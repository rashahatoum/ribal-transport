"use client";

import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { GlobeSimpleIcon } from "@phosphor-icons/react/dist/csr/GlobeSimple";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { localeCodes, locales, type Locale } from "@/i18n/config";
import { cx } from "@/lib/cx";

type LanguageDropdownProps = {
  locale: Locale;
  /** Visible group label, e.g. "Language" / "Taal". */
  label: string;
  /** Language self-names keyed by locale. */
  names: Record<Locale, string>;
  /** Which edge the panel aligns to. */
  align?: "start" | "end";
};

/**
 * Disclosure-pattern language picker: a button reveals a short list of language
 * links. Closes on Escape (focus returns to the button), outside click, focus
 * leaving the component, or choosing a language. For light surfaces (beige navbar).
 */
export function LanguageDropdown({ locale, label, names, align = "end" }: LanguageDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${label}: ${localeCodes[locale]} (${names[locale]})`}
        onClick={() => setOpen((value) => !value)}
        className="group flex h-10 items-center gap-1.5 rounded-control px-2.5 text-fg-muted transition-colors duration-(--duration-base) hover:bg-fg/6 hover:text-fg aria-expanded:bg-fg/8 aria-expanded:text-fg"
      >
        <GlobeSimpleIcon aria-hidden="true" className="size-[1.125rem]" />
        <span className="text-eyebrow tracking-[0.14em]">{localeCodes[locale]}</span>
        <CaretDownIcon
          aria-hidden="true"
          weight="bold"
          className="size-3 transition-transform duration-(--duration-base) ease-out group-aria-expanded:rotate-180"
        />
      </button>

      <div
        id={panelId}
        data-open={open}
        className={cx(
          "invisible absolute top-[calc(100%+0.625rem)] z-10 min-w-36translate-y-1 rounded-control bg-surface p-1.5 opacity-0 shadow-lg ring-1 ring-line transition-[opacity,transform,visibility] duration-(--duration-base) ease-out data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100",
          align === "end" ? "right-0 origin-top-right" : "left-0 origin-top-left",
        )}
      >
        <p aria-hidden="true" className="px-2.5 pb-1.5 pt-1 text-eyebrow text-fg-muted">
          {label}
        </p>
        <ul aria-label={label}>
          {locales.map((code) => {
            const isCurrent = code === locale;
            return (
              <li key={code}>
                <Link
                  href={`/${code}`}
                  hrefLang={code}
                  lang={code}
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className={cx(
                    "flex h-10 items-center justify-between gap-6 rounded-sm px-2.5 text-label transition-colors duration-(--duration-fast)",
                    isCurrent
                      ? "text-fg"
                      : "text-fg-muted hover:bg-fg/6 hover:text-fg",
                  )}
                >
                  <span>
                    <span className="tracking-[0.08em]">{localeCodes[code]}</span>
                    <span className="sr-only"> ({names[code]})</span>
                  </span>
                  {isCurrent && <CheckIcon aria-hidden="true" weight="bold" className="size-4 text-fg-accent" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
