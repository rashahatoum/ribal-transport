import { cx } from "@/lib/cx";

type StepProgressProps = {
  /** Visible step names in order. */
  steps: readonly string[];
  /** Zero-based index of the current step. */
  current: number;
  /** Accessible name of the list, e.g. "Progress". */
  label: string;
  /**
   * Makes the finished steps buttons that go back to that step. Steps ahead
   * stay plain text: they can only be reached through the form's own checks.
   */
  onSelect?: (index: number) => void;
  /** Accessible name of such a button, e.g. "Back to step: Route". Required with `onSelect`. */
  selectLabel?: (step: string) => string;
};

/** Segmented progress indicator: done and current segments fill with gold. */
export function StepProgress({ steps, current, label, onSelect, selectLabel }: StepProgressProps) {
  return (
    <ol aria-label={label} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((step, index) => {
        const bar = (
          // The gold fill grows from the left when a step is reached and shrinks back when it is left.
          <span aria-hidden="true" className="block h-1 overflow-hidden rounded-full bg-line">
            <span
              className={cx(
                "block h-full origin-left rounded-full bg-accent transition-transform duration-(--duration-slow) ease-out",
                index <= current ? "scale-x-100" : "scale-x-0",
              )}
            />
          </span>
        );
        const name = "mt-2 block text-body-sm";
        return (
          <li key={step} aria-current={index === current ? "step" : undefined}>
            {onSelect && index < current ? (
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-label={selectLabel?.(step)}
                className="group block w-full pb-1 text-left"
              >
                {bar}
                <span className={cx(name, "text-fg-muted underline-offset-4 transition-colors duration-(--duration-base) group-hover:text-fg group-hover:underline")}>
                  {step}
                </span>
              </button>
            ) : (
              <>
                {bar}
                <span className={cx(name, index === current ? "font-semibold text-fg" : "text-fg-muted")}>{step}</span>
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
}
