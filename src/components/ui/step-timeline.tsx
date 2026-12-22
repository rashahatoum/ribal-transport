import { VanIcon } from "@phosphor-icons/react/dist/ssr/Van";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./step-timeline.module.css";

export type TimelineStep = {
  /** Decorative icon (rendered with `aria-hidden` by the caller). */
  icon: ReactNode;
  title: string;
  text: string;
};

type StepTimelineProps = {
  steps: TimelineStep[];
  className?: string;
};

/**
 * Numbered process steps on dark (inverse) surfaces, joined by a dashed gold
 * "road" line (echoing the navbar): vertical on small screens, horizontal from
 * `lg`. Semantic ordered list; numbers and line are decorative.
 *
 * While the list scrolls through the screen the road is driven (see the CSS
 * module): it fills with gold behind a marker and each badge turns gold when
 * the marker reaches it. All of that is decoration on top of the static
 * timeline, which is what browsers without scroll-driven animations and
 * visitors who prefer reduced motion get.
 */
export function StepTimeline({ steps, className }: StepTimelineProps) {
  return (
    <ol
      className={cx(styles.trip, "grid lg:grid-cols-(--cols) lg:gap-x-8", className)}
      style={{ "--cols": `repeat(${steps.length}, minmax(0, 1fr))`, "--segments": steps.length - 1 } as CSSProperties}
    >
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li
            key={step.title}
            className={cx(styles.step, "relative flex gap-5 lg:flex-col lg:gap-6", !isLast && "pb-10 lg:pb-0")}
            style={{ "--i": index } as CSSProperties}
          >
            {!isLast ? (
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-7 top-16 border-l-2 border-dashed border-fg-accent-inverse/55 lg:bottom-auto lg:left-18 lg:-right-6 lg:top-7 lg:border-l-0 lg:border-t-2"
              >
                <span className={cx(styles.travelled, "bg-accent")} />
                <span className={cx(styles.marker, styles.dot, "size-2.5 rounded-full bg-accent ring-4 ring-fg-accent-inverse/25")} />
                <span className={cx(styles.marker, styles.van, "text-fg-accent-inverse")}>
                  <VanIcon weight="fill" className="size-8" />
                </span>
              </span>
            ) : null}
            <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-inverse-raised text-fg-accent-inverse ring-1 ring-fg-accent-inverse/45 [&>svg]:size-7">
              {step.icon}
              {/* The same badge in gold, faded in when the marker arrives. */}
              <span aria-hidden="true" className={cx(styles.arrived, "absolute inset-0 place-items-center rounded-full bg-accent text-on-accent [&>svg]:size-7")}>
                {step.icon}
              </span>
            </span>
            <div className="pt-1 lg:pt-0">
              <p aria-hidden="true" className="text-eyebrow text-fg-accent-inverse">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-heading-sm">{step.title}</h3>
              <p className="mt-2 max-w-md text-body-sm text-fg-inverse-muted">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
