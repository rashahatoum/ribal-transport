/*
 * VISUAL PLACEHOLDER of the multi-step quote form (step 1 of 3). No logic,
 * validation, state or submission yet: it is not a <form>, and the button does
 * nothing. Replaced by the real form in its own task.
 */
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { useId } from "react";
import { cx } from "@/lib/cx";

export type QuoteFormPreviewLabels = {
  title: string;
  /** "Step {current} of {total}". */
  stepOf: string;
  steps: { route: string; shipment: string; contact: string };
  pickup: { label: string; placeholder: string };
  delivery: { label: string; placeholder: string };
  next: string;
  note: string;
};

type QuoteFormPreviewProps = {
  labels: QuoteFormPreviewLabels;
  id?: string;
  className?: string;
};

export function QuoteFormPreview({ labels, id, className }: QuoteFormPreviewProps) {
  const fieldId = useId();
  const steps = [labels.steps.route, labels.steps.shipment, labels.steps.contact];
  const current = 0;
  const stepText = labels.stepOf
    .replace("{current}", String(current + 1))
    .replace("{total}", String(steps.length));
  const fields = [
    { key: "pickup", ...labels.pickup },
    { key: "delivery", ...labels.delivery },
  ];

  return (
    <div id={id} className={cx("scheme-light rounded-panel p-6 shadow-lg sm:p-8", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-heading-md">{labels.title}</h2>
        <p className="text-eyebrow text-fg-accent">{stepText}</p>
      </div>

      <ol className="mt-5 grid grid-cols-3 gap-2">
        {steps.map((step, index) => (
          <li key={step} aria-current={index === current ? "step" : undefined}>
            <span
              aria-hidden="true"
              className={cx("block h-1 rounded-full", index <= current ? "bg-accent" : "bg-line")}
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

      <div className="mt-6 space-y-4">
        {fields.map((field) => (
          <div key={field.key}>
            <label htmlFor={`${fieldId}-${field.key}`} className="text-label">
              {field.label}
            </label>
            <div className="relative mt-1.5">
              <MapPinIcon
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-fg-muted"
              />
              <input
                id={`${fieldId}-${field.key}`}
                type="text"
                placeholder={field.placeholder}
                className="field pl-11"
              />
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="group btn btn-primary btn-lg mt-6 w-full">
        {labels.next}
        <ArrowRightIcon aria-hidden="true" weight="bold" className="nudge-icon size-4" />
      </button>

      <p className="mt-4 flex gap-2.5 text-body-sm text-fg-muted">
        <WhatsappLogoIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-success" />
        {labels.note}
      </p>
    </div>
  );
}
