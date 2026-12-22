"use client";

import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { PathIcon } from "@phosphor-icons/react/dist/csr/Path";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { describedBy, FieldMessages, SelectField, TextAreaField, TextField } from "@/components/ui/form-field";
import { StepProgress } from "@/components/ui/step-progress";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/cx";
import { AddressField, GoogleMapsAttribution, postJson } from "./address-field";
import {
  buildQuoteMessage,
  clean,
  emptyQuoteRequest,
  firstInvalidStep,
  formatKilometers,
  goodsTypes,
  quoteSteps,
  validateStep,
  whatsappUrl,
  type GoodsType,
  type QuoteErrors,
  type QuoteRequest,
  type QuoteStep,
} from "@/lib/quote-request";

export type QuoteFormLabels = Dictionary["quoteForm"];

type QuoteFormProps = {
  labels: QuoteFormLabels;
  whatsappNumber: string;
  /**
   * Set when the Maps key is configured on the server: address suggestions,
   * "Use my location" and the driving distance, in this language.
   */
  addressLookupLanguage?: Locale;
};

/** A distance belongs to the exact pair of address texts it was calculated for. */
type RouteDistance = { pickup: string; delivery: string; meters: number };

/**
 * Multi-step quote request: details → route → shipment, then WhatsApp opens
 * with a prefilled message that the customer sends themselves (no separate
 * review step, D-039). Values live in memory only (kept when going back and
 * forth; nothing is stored). The only server calls are the optional address
 * lookups of `AddressField` (D-072) and the driving distance requested when
 * the route step is completed (D-073); addresses stay plain editable text.
 */
export function QuoteForm({ labels, whatsappNumber, addressLookupLanguage }: QuoteFormProps) {
  const [data, setData] = useState<QuoteRequest>(emptyQuoteRequest);
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [attempt, setAttempt] = useState(0);
  const [opened, setOpened] = useState(false);
  // Which way the last step change went, for the slide-in of the new step.
  const [direction, setDirection] = useState<"forward" | "back" | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const movedRef = useRef(false);
  const [distance, setDistance] = useState<RouteDistance | null>(null);
  const distanceRequest = useRef<{ key: string; controller: AbortController } | null>(null);
  const summaryId = useId();
  const addressLookup = addressLookupLanguage ? { language: addressLookupLanguage, labels: labels.address } : undefined;

  const step = quoteSteps[stepIndex];
  const isLast = stepIndex === quoteSteps.length - 1;
  const hasErrors = Object.keys(errors).length > 0;
  const stepNames = quoteSteps.map((key) => labels.steps[key]);
  const stepText = labels.stepOf
    .replace("{current}", String(stepIndex + 1))
    .replace("{total}", String(quoteSteps.length));
  const goodsTypeName = data.goodsType ? labels.goodsType.options[data.goodsType] : "";
  // Only a distance for the addresses as they are now; after an edit it is dropped until recalculated.
  const distanceText =
    addressLookupLanguage && distance && distance.pickup === clean(data.pickup) && distance.delivery === clean(data.delivery)
      ? labels.distance.value.replace("{km}", formatKilometers(distance.meters, addressLookupLanguage))
      : undefined;
  const url = whatsappUrl(whatsappNumber, buildQuoteMessage(data, labels.message, goodsTypeName, distanceText));
  const errorText = (field: keyof QuoteRequest) => {
    const code = errors[field];
    return code ? labels.errors[code] : undefined;
  };

  // Move focus to the new step's heading (not on first render), so keyboard and
  // screen-reader users continue from the top of the step.
  useEffect(() => {
    if (movedRef.current) headingRef.current?.focus();
  }, [stepIndex]);

  useEffect(() => () => distanceRequest.current?.controller.abort(), []);

  // A link elsewhere on the page (a service card) can name the kind of goods
  // it stands for; following it to the form preselects that type.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const value = (event.target as Element | null)?.closest?.("[data-quote-goods]")?.getAttribute("data-quote-goods");
      if (!value || !(goodsTypes as readonly string[]).includes(value)) return;
      setData((current) => ({ ...current, goodsType: value as GoodsType }));
      setErrors((current) => {
        if (!("goodsType" in current)) return current;
        const next = { ...current };
        delete next.goodsType;
        return next;
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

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
    if (index !== stepIndex) setDirection(index > stepIndex ? "forward" : "back");
    setStepIndex(index);
  }

  /**
   * Asks for the driving distance once per pair of addresses, when the route
   * step is completed. It has to be ready before the final button is pressed:
   * WhatsApp must open inside that click, so nothing can be awaited there.
   * Any failure just leaves the request without a distance.
   */
  function loadDistance() {
    if (!addressLookupLanguage) return;
    const pickup = clean(data.pickup);
    const delivery = clean(data.delivery);
    const key = `${pickup}\n${delivery}`;
    if (distanceRequest.current?.key === key) return;

    distanceRequest.current?.controller.abort();
    const controller = new AbortController();
    distanceRequest.current = { key, controller };
    setDistance(null);
    postJson<{ meters: number | null }>(
      "/api/address/distance",
      { origin: pickup, destination: delivery, language: addressLookupLanguage },
      controller.signal,
    )
      .then((result) => {
        if (typeof result.meters === "number" && result.meters > 0) setDistance({ pickup, delivery, meters: result.meters });
      })
      .catch(() => {
        // Let a later visit to the step try again, unless a newer request took over.
        if (distanceRequest.current?.controller === controller) distanceRequest.current = null;
      });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const stepErrors = validateStep(step, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setAttempt((value) => value + 1);
      return;
    }
    if (!isLast) {
      if (step === "route") loadDistance();
      goTo(stepIndex + 1);
      return;
    }
    // Final safety check: every step must still be valid.
    const invalid = firstInvalidStep(data);
    if (invalid) {
      goTo(quoteSteps.indexOf(invalid));
      return;
    }
    // Runs inside the submit gesture, so pop-up blockers allow it. If it is
    // blocked anyway, the status panel offers a normal link.
    window.open(url, "_blank", "noopener,noreferrer");
    setOpened(true);
  }

  const panel = (key: QuoteStep, content: ReactNode) =>
    key === step ? <div className="space-y-5">{content}</div> : null;

  return (
    <div className="scheme-light rounded-panel p-6 shadow-lg sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-heading-md">{labels.title}</p>
        <p className="text-eyebrow text-fg-accent">{stepText}</p>
      </div>

      <div className="mt-5">
        <StepProgress
          steps={stepNames}
          current={stepIndex}
          label={labels.progressLabel}
          onSelect={goTo}
          selectLabel={(name) => labels.stepBack.replace("{step}", name)}
        />
      </div>

      <form ref={formRef} noValidate onSubmit={handleSubmit} aria-describedby={hasErrors ? summaryId : undefined} className="mt-7">
        {/* Keyed by step: the new step's heading and fields slide in together. */}
        <div key={step} className={direction === "forward" ? "step-enter-forward" : direction === "back" ? "step-enter-back" : undefined}>
        <h3 ref={headingRef} tabIndex={-1} className="text-heading-sm outline-none">
          {labels.headings[step]}
        </h3>

        {hasErrors ? (
          <p id={summaryId} role="alert" className="mt-3 rounded-md bg-error-soft px-3 py-2 text-body-sm text-error">
            {labels.errors.summary}
          </p>
        ) : null}

        <div className="mt-5">
          {panel(
            "contact",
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
            </>,
          )}

          {panel(
            "route",
            <>
              <AddressField
                label={labels.pickup.label}
                placeholder={labels.pickup.placeholder}
                autoComplete="street-address"
                value={data.pickup}
                onChange={(value) => update("pickup", value)}
                error={errorText("pickup")}
                lookup={addressLookup}
              />
              <AddressField
                label={labels.delivery.label}
                placeholder={labels.delivery.placeholder}
                autoComplete="off"
                value={data.delivery}
                onChange={(value) => update("delivery", value)}
                error={errorText("delivery")}
                lookup={addressLookup}
              />
            </>,
          )}

          {panel(
            "shipment",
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
            </>,
          )}
        </div>
        </div>

        {/* On a narrow phone the long last-step label does not fit beside Back: it then takes its own row above it, and wraps its text only as a last resort. */}
        <div className={cx("mt-7 flex flex-wrap-reverse items-center gap-3", stepIndex === 0 ? "justify-end" : "justify-between")}>
          {stepIndex > 0 ? (
            <button type="button" onClick={() => goTo(stepIndex - 1)} className="group btn btn-outline btn-lg">
              <ArrowLeftIcon aria-hidden="true" weight="bold" className="size-4" />
              {labels.back}
            </button>
          ) : null}
          <button
            type="submit"
            className={cx(
              "group btn btn-primary btn-lg min-w-0 max-sm:grow max-sm:px-5 max-sm:whitespace-normal max-sm:leading-tight",
              stepIndex === 0 && "w-full",
            )}
          >
            {isLast ? (
              <>
                <WhatsappLogoIcon aria-hidden="true" weight="bold" className="size-5" />
                {labels.handoff.send}
              </>
            ) : (
              <>
                {labels.next}
                <ArrowRightIcon aria-hidden="true" weight="bold" className="nudge-icon size-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Below the buttons, so its late arrival moves nothing the customer is using. */}
      {isLast && distanceText ? (
        <p role="status" className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-body-sm text-fg-muted">
          <PathIcon aria-hidden="true" className="size-5 shrink-0" />
          <span>
            {labels.distance.label}: <span className="text-fg">{distanceText}</span>
          </span>
          <GoogleMapsAttribution />
        </p>
      ) : null}

      {opened ? (
        <div role="status" className="mt-5 rounded-md bg-success-soft p-4">
          <p className="flex items-center gap-2 text-label text-success">
            <CheckCircleIcon aria-hidden="true" weight="bold" className="size-5 shrink-0" />
            {labels.handoff.openedTitle}
          </p>
          <p className="mt-1.5 text-body-sm text-fg">{labels.handoff.openedBody}</p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-label text-fg-accent underline-offset-4 hover:underline"
          >
            <WhatsappLogoIcon aria-hidden="true" weight="bold" className="size-4" />
            {labels.handoff.reopen}
          </a>
        </div>
      ) : (
        <p className="mt-5 flex gap-2.5 text-body-sm text-fg-muted">
          <WhatsappLogoIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-success" />
          {labels.note}
        </p>
      )}
    </div>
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
