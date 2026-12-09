"use client";

import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy";
import { MapPinIcon } from "@phosphor-icons/react/dist/csr/MapPin";
import { PencilSimpleIcon } from "@phosphor-icons/react/dist/csr/PencilSimple";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { useEffect, useId, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { describedBy, FieldMessages, SelectField, TextAreaField, TextField } from "@/components/ui/form-field";
import { StepProgress } from "@/components/ui/step-progress";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/cx";
import {
  buildQuoteMessage,
  emptyQuoteRequest,
  firstInvalidStep,
  formatDimensions,
  formatWeight,
  goodsTypes,
  quoteSteps,
  validateStep,
  whatsappUrl,
  type QuoteErrors,
  type QuoteRequest,
} from "@/lib/quote-request";

export type QuoteFormLabels = Dictionary["quoteForm"];

type QuoteFormProps = {
  labels: QuoteFormLabels;
  whatsappNumber: string;
  whatsappDisplay: string;
};

/**
 * Multi-step quote request: details → route → shipment → review, then a
 * prefilled WhatsApp message that the customer sends themselves. Values live
 * in memory only (kept when going back and forth; nothing is stored or sent
 * to a server). Addresses are manual text for now (Maps can replace the
 * address inputs later without changing the data model).
 */
export function QuoteForm({ labels, whatsappNumber, whatsappDisplay }: QuoteFormProps) {
  const [data, setData] = useState<QuoteRequest>(emptyQuoteRequest);
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [attempt, setAttempt] = useState(0);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const movedRef = useRef(false);
  const summaryId = useId();

  const step = quoteSteps[stepIndex];
  const hasErrors = Object.keys(errors).length > 0;
  const stepNames = quoteSteps.map((key) => labels.steps[key]);
  const stepText = labels.stepOf
    .replace("{current}", String(stepIndex + 1))
    .replace("{total}", String(quoteSteps.length));
  const goodsTypeName = data.goodsType ? labels.goodsType.options[data.goodsType] : "";
  const message = buildQuoteMessage(data, labels.message, goodsTypeName);
  const errorText = (field: keyof QuoteRequest) => {
    const code = errors[field];
    return code ? labels.errors[code] : undefined;
  };

  // Move focus to the new step's heading (not on first render), so keyboard and
  // screen-reader users continue from the top of the step.
  useEffect(() => {
    if (movedRef.current) headingRef.current?.focus();
  }, [stepIndex]);

  // After a failed "Next", focus the first invalid field.
  useEffect(() => {
    if (attempt > 0) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [attempt]);

  function update<K extends keyof QuoteRequest>(field: K, value: QuoteRequest[K]) {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function clearErrors(...fields: Array<keyof QuoteRequest>) {
    setErrors((current) => {
      const next = { ...current };
      for (const field of fields) delete next[field];
      return next;
    });
  }

  function goTo(index: number) {
    movedRef.current = true;
    setErrors({});
    setOpened(false);
    setCopied(false);
    setStepIndex(index);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === "review") return;
    const stepErrors = validateStep(step, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setAttempt((value) => value + 1);
      return;
    }
    goTo(stepIndex + 1);
  }

  function handleOpenWhatsApp(event: MouseEvent<HTMLAnchorElement>) {
    // Final safety check: every step must still be valid.
    const invalid = firstInvalidStep(data);
    if (invalid) {
      event.preventDefault();
      goTo(quoteSteps.indexOf(invalid));
      return;
    }
    setOpened(true);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      // Clipboard blocked: select the visible message so it can be copied manually.
      messageRef.current?.select();
    }
  }

  const url = whatsappUrl(whatsappNumber, message);

  return (
    <div className="scheme-light rounded-panel p-6 shadow-lg sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-heading-md">{labels.title}</p>
        <p className="text-eyebrow text-fg-accent">{stepText}</p>
      </div>

      <div className="mt-5">
        <StepProgress steps={stepNames} current={stepIndex} label={labels.progressLabel} />
      </div>

      <form ref={formRef} noValidate onSubmit={handleSubmit} aria-describedby={hasErrors ? summaryId : undefined} className="mt-7">
        <h3 ref={headingRef} tabIndex={-1} className="text-heading-sm outline-none">
          {labels.headings[step]}
        </h3>

        {hasErrors ? (
          <p id={summaryId} role="alert" className="mt-3 rounded-md bg-error-soft px-3 py-2 text-body-sm text-error">
            {labels.errors.summary}
          </p>
        ) : null}

        <div className="mt-5 space-y-5">
          {step === "contact" ? (
            <>
              <TextField
                label={labels.name.label}
                name="name"
                autoComplete="name"
                value={data.name}
                onChange={(event) => update("name", event.target.value)}
                error={errorText("name")}
              />
              <TextField
                label={labels.phone.label}
                hint={labels.phone.hint}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={data.phone}
                onChange={(event) => update("phone", event.target.value)}
                error={errorText("phone")}
              />
            </>
          ) : null}

          {step === "route" ? (
            <>
              <AddressField
                label={labels.pickup.label}
                placeholder={labels.pickup.placeholder}
                autoComplete="street-address"
                value={data.pickup}
                onChange={(value) => update("pickup", value)}
                error={errorText("pickup")}
              />
              <AddressField
                label={labels.delivery.label}
                placeholder={labels.delivery.placeholder}
                autoComplete="off"
                value={data.delivery}
                onChange={(value) => update("delivery", value)}
                error={errorText("delivery")}
              />
            </>
          ) : null}

          {step === "shipment" ? (
            <>
              <SelectField
                label={labels.goodsType.label}
                placeholder={labels.goodsType.placeholder}
                options={goodsTypes.map((value) => ({ value, label: labels.goodsType.options[value] }))}
                value={data.goodsType}
                onChange={(event) => update("goodsType", event.target.value as QuoteRequest["goodsType"])}
                error={errorText("goodsType")}
              />
              <TextAreaField
                label={labels.description.label}
                placeholder={labels.description.placeholder}
                rows={3}
                value={data.description}
                onChange={(event) => update("description", event.target.value)}
              />
              <p className="text-body-sm text-fg-muted">{labels.unsureHint}</p>

              <MeasureGroup
                legend={labels.dimensions.label}
                hint={labels.dimensions.hint}
                error={errorText("length") ?? errorText("width") ?? errorText("height")}
                unsureLabel={labels.unsure}
                unsure={data.dimensionsUnsure}
                onUnsureChange={(value) => {
                  update("dimensionsUnsure", value);
                  clearErrors("length", "width", "height");
                }}
              >
                {(describedById) => (
                  <div className="grid grid-cols-3 gap-3">
                    {(["length", "width", "height"] as const).map((field) => (
                      <MeasureInput
                        key={field}
                        label={labels.dimensions[field]}
                        unit="cm"
                        value={data[field]}
                        disabled={data.dimensionsUnsure}
                        invalid={Boolean(errors[field])}
                        describedById={describedById}
                        onChange={(value) => update(field, value)}
                      />
                    ))}
                  </div>
                )}
              </MeasureGroup>

              <MeasureGroup
                legend={labels.weight.label}
                hint={labels.weight.hint}
                error={errorText("weight")}
                unsureLabel={labels.unsure}
                unsure={data.weightUnsure}
                onUnsureChange={(value) => {
                  update("weightUnsure", value);
                  clearErrors("weight");
                }}
              >
                {(describedById) => (
                  <div className="max-w-40">
                    <MeasureInput
                      label={labels.weight.label}
                      hideLabel
                      unit="kg"
                      value={data.weight}
                      disabled={data.weightUnsure}
                      invalid={Boolean(errors.weight)}
                      describedById={describedById}
                      onChange={(value) => update("weight", value)}
                    />
                  </div>
                )}
              </MeasureGroup>
            </>
          ) : null}

          {step === "review" ? (
            <ReviewStep
              labels={labels}
              data={data}
              goodsTypeName={goodsTypeName}
              onEdit={(target) => goTo(quoteSteps.indexOf(target))}
            />
          ) : null}
        </div>

        {step === "review" ? (
          <div className="mt-7 space-y-4">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpenWhatsApp}
              className="group btn btn-primary btn-lg w-full"
            >
              <WhatsappLogoIcon aria-hidden="true" weight="bold" className="size-5" />
              {opened ? labels.review.reopen : labels.review.send}
            </a>

            {opened ? (
              <div role="status" className="rounded-md bg-success-soft p-4">
                <p className="flex items-center gap-2 text-label text-success">
                  <CheckCircleIcon aria-hidden="true" weight="bold" className="size-5 shrink-0" />
                  {labels.review.openedTitle}
                </p>
                <p className="mt-1.5 text-body-sm text-fg">{labels.review.openedBody}</p>
              </div>
            ) : null}

            <div className="border-t border-line pt-4">
              <p className="text-body-sm text-fg-muted">
                {labels.review.fallback.replace("{phone}", whatsappDisplay)}
              </p>
              <label htmlFor={`${summaryId}-message`} className="sr-only">
                {labels.review.messageLabel}
              </label>
              <textarea
                ref={messageRef}
                id={`${summaryId}-message`}
                readOnly
                value={message}
                rows={6}
                className="field mt-3 min-h-0 resize-none text-body-sm"
              />
              <button type="button" onClick={handleCopy} className="btn btn-outline btn-sm mt-3">
                <CopyIcon aria-hidden="true" weight="bold" className="size-4" />
                {copied ? labels.review.copied : labels.review.copy}
              </button>
              <span role="status" className="sr-only">
                {copied ? labels.review.copied : ""}
              </span>
            </div>
          </div>
        ) : null}

        <div className={cx("mt-7 flex items-center gap-3", stepIndex === 0 ? "justify-end" : "justify-between")}>
          {stepIndex > 0 ? (
            <button type="button" onClick={() => goTo(stepIndex - 1)} className="group btn btn-outline btn-lg">
              <ArrowLeftIcon aria-hidden="true" weight="bold" className="size-4" />
              {labels.back}
            </button>
          ) : null}
          {step !== "review" ? (
            <button type="submit" className={cx("group btn btn-primary btn-lg", stepIndex === 0 && "w-full")}>
              {labels.next}
              <ArrowRightIcon aria-hidden="true" weight="bold" className="nudge-icon size-4" />
            </button>
          ) : null}
        </div>
      </form>

      {step !== "review" ? (
        <p className="mt-5 flex gap-2.5 text-body-sm text-fg-muted">
          <WhatsappLogoIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-success" />
          {labels.note}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Manual address input. Kept as its own component so a Places autocomplete
 * can replace it later without touching the form logic.
 */
function AddressField({
  label,
  placeholder,
  autoComplete,
  value,
  onChange,
  error,
}: {
  label: string;
  placeholder: string;
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <TextField
      label={label}
      placeholder={placeholder}
      autoComplete={autoComplete}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={error}
      icon={<MapPinIcon className="size-5" />}
    />
  );
}

/** Fieldset for a required measurement with a "Not sure" escape hatch. */
function MeasureGroup({
  legend,
  hint,
  error,
  unsureLabel,
  unsure,
  onUnsureChange,
  children,
}: {
  legend: string;
  hint: string;
  error?: string;
  unsureLabel: string;
  unsure: boolean;
  onUnsureChange: (value: boolean) => void;
  children: (describedById: string | undefined) => ReactNode;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return (
    <fieldset>
      <legend className="text-label">{legend}</legend>
      <p id={hintId} className="mb-2 mt-1 text-body-sm text-fg-muted">
        {hint}
      </p>
      {children(describedBy(hintId, hint, errorId, error))}
      <FieldMessages hintId={hintId} errorId={errorId} error={error} />
      <label className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-body-sm">
        <input
          type="checkbox"
          checked={unsure}
          onChange={(event) => onUnsureChange(event.target.checked)}
          className="size-5 accent-fg-accent"
        />
        {unsureLabel}
      </label>
    </fieldset>
  );
}

function MeasureInput({
  label,
  hideLabel = false,
  unit,
  value,
  disabled,
  invalid,
  describedById,
  onChange,
}: {
  label: string;
  hideLabel?: boolean;
  unit: string;
  value: string;
  disabled: boolean;
  invalid: boolean;
  describedById?: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "text-body-sm text-fg-muted"}>
        {label}
      </label>
      <div className={cx("relative", !hideLabel && "mt-1")}>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          disabled={disabled}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={describedById}
          onChange={(event) => onChange(event.target.value)}
          className="field pr-11"
        />
        <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-body-sm text-fg-muted">
          {unit}
        </span>
      </div>
    </div>
  );
}

/** Summary of all entered values with a way back to each step. */
function ReviewStep({
  labels,
  data,
  goodsTypeName,
  onEdit,
}: {
  labels: QuoteFormLabels;
  data: QuoteRequest;
  goodsTypeName: string;
  onEdit: (step: "contact" | "route" | "shipment") => void;
}) {
  const notSure = labels.message.notSure;
  const sections = [
    {
      step: "contact" as const,
      rows: [
        [labels.name.label, data.name],
        [labels.phone.label, data.phone],
      ],
    },
    {
      step: "route" as const,
      rows: [
        [labels.pickup.label, data.pickup],
        [labels.delivery.label, data.delivery],
      ],
    },
    {
      step: "shipment" as const,
      rows: [
        [labels.goodsType.label, goodsTypeName],
        ...(data.description.trim() ? [[labels.message.description, data.description.trim()]] : []),
        [labels.message.dimensions, formatDimensions(data, notSure)],
        [labels.message.weight, formatWeight(data, notSure)],
      ],
    },
  ];

  return (
    <div>
      <p className="text-body-sm text-fg-muted">{labels.review.intro}</p>
      <div className="mt-4 divide-y divide-line rounded-md border border-line">
        {sections.map((section) => (
          <div key={section.step} className="flex items-start gap-4 p-4">
            <dl className="flex-1 space-y-2">
              {section.rows.map(([term, value]) => (
                <div key={term} className="grid gap-0.5 sm:grid-cols-[10rem_1fr] sm:gap-3">
                  <dt className="text-body-sm text-fg-muted">{term}</dt>
                  <dd className="text-body-sm wrap-break-word font-semibold text-fg">{value}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => onEdit(section.step)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-sm px-2 text-label text-fg-accent hover:underline"
            >
              <PencilSimpleIcon aria-hidden="true" weight="bold" className="size-4" />
              {labels.review.edit}
              <span className="sr-only">: {labels.steps[section.step]}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
