/**
 * Short, optional sound cues played through one shared Web Audio context.
 *
 * Browsers (iOS Safari in particular) only allow audio that is unlocked inside
 * a user gesture. Call `primeAudioCue` synchronously in the click handler: it
 * creates/resumes the context and starts fetching + decoding the file once.
 * `playAudioCue` can then run later (e.g. when an animation ends).
 *
 * Every failure (no Web Audio, missing file, decode error, blocked context) is
 * silent: the cue is simply not played. Nothing is loaded before the first call.
 */

type AudioContextConstructor = typeof AudioContext;

let context: AudioContext | null = null;
const buffers = new Map<string, Promise<AudioBuffer | null>>();
const playing = new Set<string>();
let warned = false;

function warnOnce(reason: unknown) {
  if (process.env.NODE_ENV !== "production" && !warned) {
    warned = true;
    console.info("[audio-cue] Sound unavailable; continuing silently.", reason);
  }
}

function getContext(): AudioContext | null {
  if (context) return context;
  const Ctor: AudioContextConstructor | undefined =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: AudioContextConstructor }).webkitAudioContext;
  if (!Ctor) return null;
  context = new Ctor();
  return context;
}

/** Unlocks audio and loads `src` once. Call inside a user gesture. */
export function primeAudioCue(src: string): void {
  try {
    const ctx = getContext();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume().catch(warnOnce);
    if (buffers.has(src)) return;
    buffers.set(
      src,
      fetch(src)
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          return response.arrayBuffer();
        })
        .then((data) => ctx.decodeAudioData(data))
        .catch((error: unknown) => {
          warnOnce(error);
          return null;
        }),
    );
  } catch (error) {
    warnOnce(error);
  }
}

/** Plays a primed cue once. Never overlaps itself; no-op if it is unavailable. */
export async function playAudioCue(src: string, gain = 1): Promise<void> {
  const ctx = context;
  const pending = buffers.get(src);
  if (!ctx || !pending || playing.has(src)) return;
  try {
    const buffer = await pending;
    if (!buffer || playing.has(src)) return;
    const source = ctx.createBufferSource();
    const volume = ctx.createGain();
    volume.gain.value = gain;
    source.buffer = buffer;
    source.connect(volume).connect(ctx.destination);
    playing.add(src);
    source.onended = () => playing.delete(src);
    source.start();
  } catch (error) {
    playing.delete(src);
    warnOnce(error);
  }
}
