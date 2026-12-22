"use client";

import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { VanCard } from "@/components/brand/van-card";

type FaqItem = { q: string; a: string };

type FaqSliderProps = {
  items: FaqItem[];
  labels: { region: string; prev: string; next: string; jump: string };
};

/** Wheel diameter in px (VanCard `size-12`): rolling without slip. */
const WHEEL_CIRCUMFERENCE = Math.PI * 48;

/** Distance between two neighbouring cards (card width + gap). */
function stepOf(track: HTMLElement): number {
  const first = track.children[0] as HTMLElement | undefined;
  const second = track.children[1] as HTMLElement | undefined;
  return first && second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
}

/**
 * Horizontal FAQ slider of van-shaped cards. Native scroll with snap points
 * (touch, trackpad, keyboard when focused) plus previous/next buttons and a
 * list of all questions that drives straight to one, so nobody has to page
 * through every van to find theirs. While the track scrolls, the wheels roll
 * by the distance travelled. All answers are in the DOM and readable without
 * interaction.
 */
export function FaqSlider({ items, labels }: FaqSliderProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const frameRef = useRef(0);
  const trackId = useId();
  const jumpId = useId();
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const step = stepOf(track);
    const max = track.scrollWidth - track.clientWidth;
    // Advancing moves the vans to the left, so they face left and the wheels roll anticlockwise.
    track.style.setProperty("--roll", `${(-track.scrollLeft / WHEEL_CIRCUMFERENCE) * 360}deg`);
    const end = track.scrollLeft >= max - 1;
    // At the end several cards can be visible at once: count the last one as current.
    setIndex(end ? items.length - 1 : Math.min(items.length - 1, Math.round(track.scrollLeft / step)));
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(end);
  }, [items.length]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frameRef.current);
    };
  }, [measure]);

  function onScroll() {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(measure);
  }

  function go(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    // From the end state (index = last), "previous" steps back from the first fully visible card.
    const from = atEnd && direction < 0 ? Math.round(track.scrollLeft / stepOf(track)) : index;
    goTo(from + direction);
  }

  function goTo(position: number) {
    const track = trackRef.current;
    if (!track) return;
    const target = track.children[Math.max(0, Math.min(items.length - 1, position))] as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The track is the offset parent (`relative`), so offsetLeft is measured from its padding edge.
    const left = target.offsetLeft - (parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0);
    track.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }

  const counter = `${String(index + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;

  return (
    <div>
      <div className="mb-8 max-w-md lg:mb-10">
        <label htmlFor={jumpId} className="text-label text-fg-inverse">
          {labels.jump}
        </label>
        {/* Shows the question in view and jumps to the chosen one. Option colours are set for the native list. */}
        <select
          id={jumpId}
          value={index}
          onChange={(event) => goTo(Number(event.target.value))}
          className="mt-2 h-12 w-full cursor-pointer truncate rounded-control bg-inverse-raised px-4 text-body text-fg-inverse ring-1 ring-line-inverse transition-shadow duration-(--duration-base) hover:ring-fg-accent-inverse/60 [&>option]:bg-surface [&>option]:text-fg"
        >
          {items.map((item, i) => (
            <option key={item.q} value={i}>
              {String(i + 1).padStart(2, "0")}. {item.q}
            </option>
          ))}
        </select>
      </div>

      <ul
        ref={trackRef}
        id={trackId}
        tabIndex={0}
        aria-label={labels.region}
        onScroll={onScroll}
        className="relative flex snap-x snap-mandatory gap-6 overflow-x-auto border-b-2 border-dashed border-fg-accent-inverse/45 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          // Exactly 1 / 2 / 3 vans per view (phone / tablet / desktop), aligned to the container.
          <li key={item.q} className="flex w-full shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
            <VanCard tone={i % 2 === 0 ? "light" : "dark"} facing="left" label={String(i + 1).padStart(2, "0")} bobDelay={`${-0.8 * i}s`} className="w-full">
              <h3 className="text-heading-sm">{item.q}</h3>
              <p className={i % 2 === 0 ? "mt-3 text-body-sm text-fg-muted" : "mt-3 text-body-sm text-fg-inverse-muted"}>{item.a}</p>
            </VanCard>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p aria-hidden="true" className="text-eyebrow text-fg-accent-inverse">
          {counter}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={atStart}
            aria-controls={trackId}
            aria-label={labels.prev}
            className="grid size-12 place-items-center rounded-full text-fg-inverse ring-1 ring-line-inverse transition-colors duration-(--duration-base) hover:bg-inverse-hover hover:ring-fg-accent-inverse/60 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <ArrowLeftIcon aria-hidden="true" weight="bold" className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={atEnd}
            aria-controls={trackId}
            aria-label={labels.next}
            className="grid size-12 place-items-center rounded-full text-fg-inverse ring-1 ring-line-inverse transition-colors duration-(--duration-base) hover:bg-inverse-hover hover:ring-fg-accent-inverse/60 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <ArrowRightIcon aria-hidden="true" weight="bold" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
