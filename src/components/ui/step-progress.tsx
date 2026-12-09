import { cx } from "@/lib/cx";

type StepProgressProps = {
  /** Visible step names in order. */
  steps: readonly string[];
  /** Zero-based index of the current step. */
  current: number;
  /** Accessible name of the list, e.g. "Progress". */
  label: string;
};

/** Segmented progress indicator: done and current segments in gold. */
export function StepProgress({ steps, current, label }: StepProgressProps) {
  return (
    <ol aria-label={label} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((step, index) => (
        <li key={step} aria-current={index === current ? "step" : undefined}>
          <span
            aria-hidden="true"
            className={cx(
              "block h-1 rounded-full transition-colors duration-(--duration-slow)",
              index <= current ? "bg-accent" : "bg-line",
            )}
          />
          <span
            className={cx(
              "mt-2 block text-body-sm",
              index === current ? "font-semibold text-fg" : "text-fg-muted",
            )}
          >
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
