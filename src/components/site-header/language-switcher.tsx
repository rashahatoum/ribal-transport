import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type LanguageSwitcherProps = {
  locale: Locale;
  labels: Dictionary["header"];
  /** `compact`: locale codes for the desktop bar. `full`: language names with a visible label (mobile menu). */
  variant: "compact" | "full";
};

export function LanguageSwitcher({ locale, labels, variant }: LanguageSwitcherProps) {
  const compact = variant === "compact";

  const list = (
    <ul
      aria-label={labels.languageLabel}
      className={
        compact
          ? // Slanted gold divider between codes, echoing the logo's diagonal separator.
            "flex items-center [&>li+li]:before:mx-1 [&>li+li]:before:block [&>li+li]:before:h-4 [&>li+li]:before:w-px [&>li+li]:before:-skew-x-[18deg] [&>li+li]:before:bg-fg-accent-inverse/50 [&>li+li]:before:content-['']"
          : "flex flex-wrap gap-x-8 gap-y-2"
      }
    >
      {locales.map((code) => {
        const isCurrent = code === locale;
        const name = labels.languages[code];

        return (
          <li key={code} className="flex items-center">
            <Link
              href={`/${code}`}
              hrefLang={code}
              lang={code}
              aria-current={isCurrent ? "true" : undefined}
              aria-label={compact ? name : undefined}
              className={`inline-flex min-h-11 items-center transition-colors duration-(--duration-base) ${
                compact ? "min-w-11 justify-center px-2 text-eyebrow" : "text-body-lg font-medium"
              } ${isCurrent ? "text-fg-accent-inverse" : "text-fg-inverse-muted hover:text-fg-inverse"}`}
            >
              <span className="lane-underline">{compact ? code.toUpperCase() : name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  if (compact) return list;

  return (
    <div>
      <p aria-hidden="true" className="mb-1 text-eyebrow text-fg-inverse-muted">
        {labels.languageLabel}
      </p>
      {list}
    </div>
  );
}
