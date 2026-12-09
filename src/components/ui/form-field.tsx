import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx } from "@/lib/cx";

/** Hint and error lines below a field. The error always has text (never color only). */
export function FieldMessages({ hintId, hint, errorId, error }: {
  hintId: string;
  hint?: string;
  errorId: string;
  error?: string;
}) {
  return (
    <>
      {hint ? (
        <p id={hintId} className="mt-1.5 text-body-sm text-fg-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-body-sm text-error">
          <WarningCircleIcon aria-hidden="true" weight="bold" className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </>
  );
}

/** Ids for `aria-describedby`: the hint, then the error when present. */
export function describedBy(hintId: string, hint: string | undefined, errorId: string, error: string | undefined) {
  return [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
}

type TextFieldProps = Omit<ComponentPropsWithoutRef<"input">, "id"> & {
  label: string;
  hint?: string;
  error?: string;
  /** Decorative leading icon (Phosphor element). */
  icon?: ReactNode;
};

/** Labelled text input with hint and error wiring (`field` utility). */
export function TextField({ label, hint, error, icon, className, ...props }: TextFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-label">
        {label}
      </label>
      <div className="relative mt-1.5">
        {icon ? (
          <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-muted">
            {icon}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(hintId, hint, errorId, error)}
          className={cx("field", icon ? "pl-11" : null)}
          {...props}
        />
      </div>
      <FieldMessages hintId={hintId} hint={hint} errorId={errorId} error={error} />
    </div>
  );
}

type SelectFieldProps = Omit<ComponentPropsWithoutRef<"select">, "id"> & {
  label: string;
  hint?: string;
  error?: string;
  placeholder: string;
  options: ReadonlyArray<{ value: string; label: string }>;
};

/** Labelled native select with a placeholder option. */
export function SelectField({ label, hint, error, placeholder, options, className, ...props }: SelectFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-label">
        {label}
      </label>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(hintId, hint, errorId, error)}
        className="field mt-1.5"
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <FieldMessages hintId={hintId} hint={hint} errorId={errorId} error={error} />
    </div>
  );
}

type TextAreaFieldProps = Omit<ComponentPropsWithoutRef<"textarea">, "id"> & {
  label: string;
  hint?: string;
};

export function TextAreaField({ label, hint, className, ...props }: TextAreaFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-label">
        {label}
      </label>
      <textarea
        id={id}
        aria-describedby={hint ? hintId : undefined}
        className="field mt-1.5 min-h-24 resize-y"
        {...props}
      />
      <FieldMessages hintId={hintId} hint={hint} errorId={`${id}-error`} />
    </div>
  );
}
