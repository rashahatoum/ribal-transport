"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cx } from "@/lib/cx";

/** Elements that already offer the quote action; while one is on screen the bar steps aside. */
const HIDE_SELECTOR = "[data-quote-bar-hide]";

type QuoteBarShellProps = {
  /** Accessible name of the bar. */
  label: string;
  /** Server-rendered actions. */
  children: ReactNode;
};

/**
 * Visibility of the phone-only quote bar. It shows only when no other quote
 * action is on screen (hero button, the quote section, the footer), so it
 * never doubles a visible button or covers the form or the footer.
 */
export function QuoteBarShell({ label, children }: QuoteBarShellProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = [...document.querySelectorAll(HIDE_SELECTOR)];
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setVisible(onScreen.size === 0);
      },
      // The strip under the sticky navbar does not count as "on screen": after a
      // jump to the next section the tail of the quote section still sits there.
      { rootMargin: "-100px 0px 0px 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label={label}
      inert={!visible}
      className={cx(
        "fixed inset-x-0 bottom-0 z-30 border-t-2 border-dashed border-fg-accent-inverse/60 bg-inverse-raised px-gutter pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lg transition-[translate,visibility] duration-(--duration-slow) ease-out motion-reduce:transition-none sm:hidden",
        visible ? "visible translate-y-0" : "invisible translate-y-full",
      )}
    >
      {children}
    </aside>
  );
}
