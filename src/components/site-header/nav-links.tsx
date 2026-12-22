"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/cx";

type NavLinksProps = {
  /** Section links in page order. `id` is the section's element id. */
  items: ReadonlyArray<{ id: string; href: string; label: string }>;
};

/**
 * Desktop section links that mark the section being read. A section counts as
 * current while it crosses a thin band just above the middle of the viewport,
 * so exactly one link (or none, between linked sections) is marked at a time.
 * On pages without these sections nothing is marked.
 */
export function NavLinks({ items }: NavLinksProps) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const inBand = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        }
        setCurrent(items.find((item) => inBand.has(item.id))?.id ?? null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <ul className="flex items-center gap-8 whitespace-nowrap">
      {items.map(({ id, href, label }) => (
        <li key={id}>
          <a
            href={href}
            aria-current={current === id ? "true" : undefined}
            className={cx(
              "lane-underline text-nav transition-colors duration-(--duration-base)",
              current === id ? "text-fg" : "text-fg-muted hover:text-fg",
            )}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
