import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type IconCardProps = {
  /** Decorative icon (rendered with `aria-hidden` by the caller). */
  icon: ReactNode;
  title: string;
  text: string;
  /** Heading level inside the surrounding section. */
  as?: "h3" | "h4";
  className?: string;
};

/**
 * Card with an icon badge, a heading and a short text, for dark (inverse)
 * surfaces: services, reasons, steps. Content comes in as props.
 */
export function IconCard({ icon, title, text, as: Heading = "h3", className }: IconCardProps) {
  return (
    <div
      className={cx(
        "group relative flex gap-5 rounded-panel bg-inverse-raised p-6 ring-1 ring-line-inverse transition-[box-shadow,transform] duration-(--duration-base) ease-out hover:ring-fg-accent-inverse/50 motion-safe:hover:-translate-y-0.5 lg:flex-col lg:gap-6 lg:p-7",
        className,
      )}
    >
      <span className="grid size-14 shrink-0 place-items-center rounded-full text-fg-accent-inverse ring-1 ring-fg-accent-inverse/45 [&>svg]:size-7">
        {icon}
      </span>
      <div>
        <Heading className="text-heading-sm">{title}</Heading>
        <p className="mt-2 text-body-sm text-fg-inverse-muted">{text}</p>
      </div>
    </div>
  );
}
