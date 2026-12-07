"use client";

import { useEffect, useRef, useState, type AnimationEvent, type CSSProperties, type ReactNode } from "react";
import { horn } from "@/config/vehicles";
import { playAudioCue, primeAudioCue } from "@/lib/audio-cue";
import { cx } from "@/lib/cx";
import styles from "./vehicle-drive-in.module.css";

type DriveInButtonProps = {
  /** Accessible name of the button. */
  label: string;
  /** Id of an element describing the interaction (optional hint). */
  describedBy?: string;
  /** Custom properties carrying the motion and vehicle values. */
  style: CSSProperties;
  /** Server-rendered photo and wheel layers. */
  children: ReactNode;
  /** Drive in once on page load (silent: browsers block sound before a gesture). */
  autoPlay?: boolean;
};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

/**
 * The interactive van: a real button that replays the drive-in on activation.
 * Activations during a drive are ignored; the horn plays once when it ends.
 */
export function DriveInButton({ label, describedBy, style, children, autoPlay = false }: DriveInButtonProps) {
  // With autoPlay the driving class is server-rendered, so the drive starts as
  // soon as the CSS applies, before hydration (no static frame, then a jump).
  const [driving, setDriving] = useState(autoPlay);
  const bodyRef = useRef<HTMLSpanElement>(null);

  // The load-time drive may finish before React hydrates (its animationend is
  // then missed): release the busy state once that drive has finished. Under
  // reduced motion there is no animation, so it is released immediately.
  useEffect(() => {
    const body = bodyRef.current;
    if (!autoPlay || !body) return;
    let active = true;
    const release = () => {
      if (active) setDriving(false);
    };
    const [drive] = body.getAnimations();
    (drive ? drive.finished : Promise.resolve()).then(release, release);
    return () => {
      active = false;
    };
  }, [autoPlay]);

  function handleClick() {
    if (driving) return;
    // Inside the user gesture: unlock audio and start loading the horn.
    primeAudioCue(horn.src);
    if (window.matchMedia(reducedMotionQuery).matches) {
      // No movement; the user still asked for the van, so the horn may sound.
      void playAudioCue(horn.src, horn.gain);
      return;
    }
    setDriving(true);
  }

  // Wheel and chassis animations bubble here too: react only to the drive
  // animation of `.body` itself (CSS module keyframe names are hashed, so
  // compare with the element's own computed animation name).
  function handleAnimationEnd(event: AnimationEvent<HTMLSpanElement>) {
    const body = event.currentTarget;
    if (event.target !== body || event.animationName !== getComputedStyle(body).animationName) {
      return;
    }
    setDriving(false);
    void playAudioCue(horn.src, horn.gain);
  }

  return (
    <button
      type="button"
      aria-label={label}
      aria-describedby={describedBy}
      className={cx(styles.van, driving && styles.driving)}
      style={style}
      onClick={handleClick}
    >
      <span ref={bodyRef} className={styles.body} onAnimationEnd={handleAnimationEnd}>
        <span className={styles.chassis}>{children}</span>
      </span>
    </button>
  );
}
