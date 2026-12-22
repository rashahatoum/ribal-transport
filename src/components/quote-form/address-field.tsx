"use client";

import { CircleNotchIcon } from "@phosphor-icons/react/dist/csr/CircleNotch";
import { CrosshairIcon } from "@phosphor-icons/react/dist/csr/Crosshair";
import { MapPinIcon } from "@phosphor-icons/react/dist/csr/MapPin";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { describedBy, FieldMessages, TextField } from "@/components/ui/form-field";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/cx";

export type AddressLookup = {
  /** Language for the suggestions and the located address. */
  language: Locale;
  labels: Dictionary["quoteForm"]["address"];
};

type AddressFieldProps = {
  label: string;
  placeholder: string;
  /** Native autofill token; only used without lookup (the suggestion list replaces it). */
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  /** Address suggestions and "Use my location". Omit for a plain text input. */
  lookup?: AddressLookup;
};

/** Minimum typed characters and typing pause before suggestions are requested. */
const MIN_INPUT = 3;
const DEBOUNCE_MS = 300;

type LocationStatus = "idle" | "locating" | "located" | "denied" | "unavailable";

/**
 * Address input of the quote form. With `lookup` it suggests addresses while
 * typing and can fill in the visitor's current address; the value stays a
 * plain, editable line of text either way, so typing by hand always works.
 */
export function AddressField({ lookup, ...field }: AddressFieldProps) {
  if (lookup) return <AddressLookupField lookup={lookup} {...field} />;

  const { onChange, ...input } = field;
  return <TextField {...input} onChange={(event) => onChange(event.target.value)} icon={<MapPinIcon className="size-5" />} />;
}

export async function postJson<T>(url: string, body: unknown, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return (await response.json()) as T;
}

/** Combobox (WAI-ARIA 1.2 "list autocomplete") over our own address endpoints. */
function AddressLookupField({ label, placeholder, value, onChange, error, lookup }: AddressFieldProps & { lookup: AddressLookup }) {
  const { language, labels } = lookup;
  const id = useId();
  const listId = `${id}-list`;
  const errorId = `${id}-error`;
  const statusId = `${id}-status`;

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [location, setLocation] = useState<LocationStatus>("idle");

  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestRef = useRef<AbortController | null>(null);

  function cancelPending() {
    if (timerRef.current) clearTimeout(timerRef.current);
    requestRef.current?.abort();
    timerRef.current = null;
    requestRef.current = null;
  }

  // Stop timers and requests when the field unmounts (e.g. on a step change).
  useEffect(() => cancelPending, []);

  function close() {
    setOpen(false);
    setActive(-1);
  }

  function handleInput(text: string) {
    onChange(text);
    setLocation("idle");
    cancelPending();

    const query = text.trim();
    if (query.length < MIN_INPUT) {
      setSuggestions([]);
      close();
      return;
    }

    timerRef.current = setTimeout(async () => {
      const controller = new AbortController();
      requestRef.current = controller;
      try {
        const data = await postJson<{ suggestions?: string[] }>("/api/address/suggest", { input: query, language }, controller.signal);
        const list = data.suggestions ?? [];
        setSuggestions(list);
        setActive(-1);
        setOpen(list.length > 0);
      } catch {
        // Suggestions are a convenience: on any failure the field stays a normal text input.
        if (!controller.signal.aborted) {
          setSuggestions([]);
          close();
        }
      }
    }, DEBOUNCE_MS);
  }

  function choose(text: string) {
    cancelPending();
    onChange(text);
    setSuggestions([]);
    close();
    inputRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (suggestions.length === 0) return;
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setOpen(true);
      setActive((current) => {
        if (!open || current < 0) return step > 0 ? 0 : suggestions.length - 1;
        return (current + step + suggestions.length) % suggestions.length;
      });
    } else if (event.key === "Enter" && open && active >= 0) {
      // Choose the highlighted suggestion instead of submitting the step.
      event.preventDefault();
      choose(suggestions[active]);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
    }
  }

  function fillFromLocation() {
    cancelPending();
    close();
    if (!("geolocation" in navigator)) {
      setLocation("unavailable");
      return;
    }
    setLocation("locating");
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          // Five decimals is about one metre: enough for an address, no more precise than needed.
          const data = await postJson<{ address?: string | null }>("/api/address/reverse", {
            latitude: Number(coords.latitude.toFixed(5)),
            longitude: Number(coords.longitude.toFixed(5)),
            language,
          });
          if (!data.address) throw new Error("No address at this position");
          onChange(data.address);
          setSuggestions([]);
          setLocation("located");
        } catch {
          setLocation("unavailable");
        }
      },
      (positionError) => setLocation(positionError.code === positionError.PERMISSION_DENIED ? "denied" : "unavailable"),
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 },
    );
  }

  const locating = location === "locating";
  const statusText =
    location === "located" ? labels.located : location === "denied" ? labels.denied : location === "unavailable" ? labels.unavailable : "";
  const failed = location === "denied" || location === "unavailable";

  return (
    <div>
      <label htmlFor={id} className="text-label">
        {label}
      </label>
      <div className="relative mt-1.5">
        <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-muted">
          <MapPinIcon className="size-5" />
        </span>
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(statusId, statusText || undefined, errorId, error)}
          autoComplete="off"
          placeholder={placeholder}
          value={value}
          onChange={(event) => handleInput(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={close}
          className="field pl-11"
        />

        {open ? (
          <div className="absolute inset-x-0 top-full z-20 mt-1.5 overflow-hidden rounded-md border border-line bg-surface shadow-lg">
            <ul id={listId} role="listbox" aria-label={labels.suggestions}>
              {suggestions.map((text, index) => (
                <li
                  key={text}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={index === active}
                  // Keep focus in the input so the click is not swallowed by its blur.
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => choose(text)}
                  className={cx(
                    "flex min-h-11 cursor-pointer items-center gap-2.5 px-3.5 py-2 text-body-sm",
                    index === active && "bg-surface-sunken",
                  )}
                >
                  <MapPinIcon aria-hidden="true" className="size-4 shrink-0 text-fg-muted" />
                  {text}
                </li>
              ))}
            </ul>
            <GoogleMapsAttribution className="block border-t border-line px-3.5 py-1.5 text-right" />
          </div>
        ) : null}
      </div>

      <FieldMessages hintId={`${id}-hint`} errorId={errorId} error={error} />

      <button
        type="button"
        onClick={fillFromLocation}
        disabled={locating}
        className="mt-1 inline-flex min-h-11 items-center gap-2 text-label text-fg-accent underline-offset-4 hover:underline disabled:cursor-progress disabled:text-fg-muted disabled:no-underline"
      >
        {locating ? (
          <CircleNotchIcon aria-hidden="true" weight="bold" className="size-4 animate-spin motion-reduce:animate-none" />
        ) : (
          <CrosshairIcon aria-hidden="true" weight="bold" className="size-4" />
        )}
        {locating ? labels.locating : labels.useLocation}
      </button>

      <p id={statusId} role="status" className={cx("text-body-sm", failed ? "text-error" : "text-fg-muted", !statusText && "sr-only")}>
        {statusText}
        {location === "located" ? <GoogleMapsAttribution className="ml-1.5" /> : null}
      </p>

      {/* Announces the number of suggestions to screen readers. */}
      <p role="status" className="sr-only">
        {open ? labels.suggestionsCount.replace("{count}", String(suggestions.length)) : ""}
      </p>
    </div>
  );
}

/**
 * Text attribution required by the Google Maps Platform terms wherever its
 * results are shown without a map: the unmodified, untranslated words
 * "Google Maps", regular weight, on one line, in one of Google's set colors.
 */
export function GoogleMapsAttribution({ className }: { className?: string }) {
  return (
    <span translate="no" className={cx("whitespace-nowrap text-body-sm font-normal text-fg-attribution", className)}>
      Google Maps
    </span>
  );
}
