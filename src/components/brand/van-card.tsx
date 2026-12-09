import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./van-card.module.css";

type VanCardProps = {
  /** `light` = the white van, `dark` = the black van (as in the fleet). */
  tone: "light" | "dark";
  /** Driving direction (cab side). Match it to the direction the card moves in. */
  facing?: "left" | "right";
  /** Small label above the content, e.g. "01". Decorative. */
  label?: string;
  children: ReactNode;
  /** Offset for the idle bob animation, so neighbouring vans do not move in sync. */
  bobDelay?: string;
  className?: string;
};

/**
 * Card drawn as a Ribal van: cargo box (content), cab with windscreen and
 * headlight, gold brand stripe and two wheels. The wheels rotate with the
 * inherited `--roll` custom property; the body bobs gently unless the user
 * prefers reduced motion. Purely presentational; content comes as children.
 */
export function VanCard({ tone, facing = "right", label, children, bobDelay, className }: VanCardProps) {
  const light = tone === "light";
  const left = facing === "left";
  const paint = light ? "bg-surface text-fg" : "bg-inverse-raised text-fg-inverse ring-1 ring-line-inverse";

  return (
    <div className={cx("relative pb-6", className)} style={{ "--bob-delay": bobDelay } as CSSProperties}>
      <div className={cx(styles.body, "relative h-full", left ? "pl-[4.5rem]" : "pr-[4.5rem]")}>
        <div
          className={cx(
            "relative h-full px-6 pb-9 pt-6",
            left ? "rounded-r-panel rounded-tl-md" : "rounded-l-panel rounded-tr-md",
            paint,
          )}
        >
          {label ? (
            <p aria-hidden="true" className={cx("text-eyebrow", light ? "text-fg-accent" : "text-fg-accent-inverse")}>
              {label}
            </p>
          ) : null}
          <div className={label ? "mt-3" : undefined}>{children}</div>
          {/* Brand stripe along the side of the van. */}
          <span aria-hidden="true" className="absolute inset-x-6 bottom-4 h-1 rounded-full bg-fg-accent-inverse" />
        </div>

        <div
          aria-hidden="true"
          className={cx(
            left ? styles.cabLeft : styles.cab,
            "absolute bottom-0 top-[38%] w-[4.5rem]",
            left ? "left-0" : "right-0",
            light ? "bg-surface" : "bg-inverse-raised",
          )}
        >
          <span
            className={cx(
              left ? styles.windowLeft : styles.window,
              "absolute top-[12%] h-[34%] w-[70%]",
              left ? "right-[10%]" : "left-[10%]",
              light ? "bg-inverse/85" : "bg-fg-inverse/15",
            )}
          />
          <span className={cx("absolute bottom-[22%] h-1.5 w-2.5 rounded-full bg-fg-accent-inverse", left ? "left-1" : "right-1")} />
        </div>
      </div>

      {/* Front wheel under the cab, rear wheel under the cargo box. */}
      <Wheel className={left ? "right-[16%]" : "left-[16%]"} />
      <Wheel className={left ? "left-3" : "right-3"} />
    </div>
  );
}

function Wheel({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={cx(styles.wheel, "absolute bottom-0 size-12", className)}
    >
      <circle cx="24" cy="24" r="22.5" className="fill-inverse stroke-fg-accent-inverse/50" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="12" className="fill-line-input" />
      {[0, 72, 144, 216, 288].map((angle) => (
        <line
          key={angle}
          x1="24"
          y1="24"
          x2="24"
          y2="13.5"
          transform={`rotate(${angle} 24 24)`}
          className="stroke-inverse"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}
      <circle cx="24" cy="24" r="3.5" className="fill-fg-accent-inverse" />
    </svg>
  );
}
