"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type MobileMenuProps = {
  openLabel: string;
  closeLabel: string;
  /** Server-rendered menu content (links, language switcher, CTA). */
  children: ReactNode;
};

/**
 * Disclosure-pattern mobile navigation. Only the open/close state lives on the
 * client; the menu content is rendered on the server and passed as children.
 */
export function MobileMenu({ openLabel, closeLabel, children }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    root.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    // Close when the viewport reaches the desktop `nav` breakpoint (see globals.css).
    const desktop = window.matchMedia("(min-width: 80rem)");
    const onBreakpoint = () => desktop.matches && setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return (
    <div className="nav:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
        className="group relative inline-flex size-11 items-center justify-center text-fg-inverse"
      >
        <span aria-hidden="true" className="relative block h-3 w-6">
          <span className="absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform duration-(--duration-slow) ease-out group-aria-expanded:translate-y-[5px] group-aria-expanded:rotate-45" />
          <span className="absolute bottom-0 right-0 h-0.5 w-4 bg-accent transition-all duration-(--duration-slow) ease-out group-aria-expanded:w-6 group-aria-expanded:-translate-y-[5px] group-aria-expanded:-rotate-45 group-aria-expanded:bg-current" />
        </span>
      </button>

      <div
        id={panelId}
        data-open={open}
        // Full-screen panel behind the floating bar: z-[-2] sits under the bar's glass (::before, z -1)
        // inside its isolated stacking context. Closes after a link is chosen (in-page anchors).
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className="invisible fixed inset-0 z-[-2] overflow-y-auto bg-inverse pt-20 opacity-0 transition-[opacity,visibility] duration-(--duration-slow) data-[open=true]:visible data-[open=true]:opacity-100"
      >
        {children}
      </div>
    </div>
  );
}
