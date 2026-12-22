"use client";

import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cx } from "@/lib/cx";

type QuestionPickerProps = {
  /** Visible label, e.g. "Go to a question". */
  label: string;
  questions: string[];
  /** Index of the question the slider shows. */
  current: number;
  onSelect: (index: number) => void;
};

const number = (index: number) => String(index + 1).padStart(2, "0");

/**
 * Jump list for the FAQ slider, in the site's own look: a dark control that
 * shows the question in view and opens a light panel with every question.
 * Disclosure pattern (like the language dropdown): the entries are buttons,
 * the current one is marked with `aria-current`. Opening moves focus to the
 * current entry; arrow keys, Home and End move between entries; Escape, an
 * outside click, focus leaving or choosing closes the panel.
 */
export function QuestionPicker({ label, questions, current, onSelect }: QuestionPickerProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const labelId = useId();
  const valueId = useId();
  const panelId = useId();

  const entries = () => Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);

  useEffect(() => {
    if (!open) return;

    // Bring the current entry into the middle of the list and focus it. The
    // panel is visible at once when it opens (see its classes), so it can take focus.
    const list = listRef.current;
    const entry = entries()[current];
    if (list && entry) list.scrollTop = entry.offsetTop - (list.clientHeight - entry.offsetHeight) / 2;
    entry?.focus({ preventScroll: true });

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
    // Only when the panel opens: the slider may move while it is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function close() {
    setOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
      return;
    }
    if (!open) {
      if ((event.key === "ArrowDown" || event.key === "ArrowUp") && event.target === buttonRef.current) {
        event.preventDefault();
        setOpen(true);
      }
      return;
    }
    const all = entries();
    const at = all.indexOf(document.activeElement as HTMLButtonElement);
    const target =
      event.key === "ArrowDown" ? Math.min(all.length - 1, at + 1)
      : event.key === "ArrowUp" ? Math.max(0, at - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? all.length - 1
      : -1;
    if (target < 0) return;
    event.preventDefault();
    all[target]?.focus();
  }

  return (
    <div
      ref={rootRef}
      className="relative z-20 max-w-md"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <p id={labelId} className="text-label text-fg-inverse">
        {label}
      </p>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-labelledby={`${labelId} ${valueId}`}
        onClick={() => setOpen((value) => !value)}
        className="group mt-2 flex h-14 w-full items-center gap-4 rounded-control bg-inverse-raised px-4 text-left ring-1 ring-line-inverse transition-[box-shadow,background-color] duration-(--duration-base) hover:bg-inverse-hover hover:ring-fg-accent-inverse/60 aria-expanded:ring-fg-accent-inverse/70"
      >
        <span id={valueId} className="flex min-w-0 flex-1 items-baseline gap-3">
          <span className="w-6 shrink-0 text-eyebrow text-fg-accent-inverse">{number(current)}</span>
          <span className="truncate text-body text-fg-inverse">{questions[current]}</span>
        </span>
        <CaretDownIcon
          aria-hidden="true"
          weight="bold"
          className="size-4 shrink-0 text-fg-accent-inverse transition-transform duration-(--duration-base) ease-out group-aria-expanded:rotate-180"
        />
      </button>

      <div
        id={panelId}
        data-open={open}
        // Closing fades out before hiding; opening shows the panel at once, so focus can move into it.
        className="scheme-light invisible absolute inset-x-0 top-[calc(100%+0.5rem)] translate-y-1 rounded-control p-1.5 opacity-0 shadow-lg ring-1 ring-line transition-[opacity,translate,visibility] duration-(--duration-base) ease-out data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100 data-[open=true]:transition-[opacity,translate]"
      >
        <ul
          ref={listRef}
          aria-labelledby={labelId}
          className="relative max-h-72 overflow-y-auto sm:max-h-80 overscroll-contain [scrollbar-color:var(--color-line-strong)_transparent] [scrollbar-width:thin]"
        >
          {questions.map((question, index) => {
            const isCurrent = index === current;
            return (
              <li key={question}>
                <button
                  type="button"
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() => {
                    onSelect(index);
                    close();
                  }}
                  className={cx(
                    "flex min-h-11 w-full items-baseline gap-3 rounded-sm px-3 py-2.5 text-left text-body-sm transition-colors duration-(--duration-fast) -outline-offset-2",
                    isCurrent ? "bg-surface-sunken font-semibold text-fg" : "text-fg-muted hover:bg-fg/6 hover:text-fg",
                  )}
                >
                  <span aria-hidden="true" className="w-6 shrink-0 text-eyebrow text-fg-accent">
                    {number(index)}
                  </span>
                  <span className="flex-1">{question}</span>
                  {isCurrent ? <CheckIcon aria-hidden="true" weight="bold" className="size-4 shrink-0 self-center text-fg-accent" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
