import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type LanguageSwitcherProps = {
  locale: Locale;
  labels: Dictionary["header"];
  /** `compact` shows locale codes (desktop bar); `full` shows language names (mobile menu). */
  variant: "compact" | "full";
};

export function LanguageSwitcher({ locale, labels, variant }: LanguageSwitcherProps) {
  return (
    <ul
      aria-label={labels.languageLabel}
      className={variant === "compact" ? "flex items-center gap-1" : "flex flex-wrap gap-x-8 gap-y-3"}
    >
      {locales.map((code) => {
        const isCurrent = code === locale;
        const name = labels.languages[code];

        return (
          <li key={code}>
            <Link
              href={`/${code}`}
              hrefLang={code}
              lang={code}
              aria-current={isCurrent ? "true" : undefined}
              aria-label={variant === "compact" ? name : undefined}
              className={
                variant === "compact"
                  ? `inline-flex h-11 min-w-11 items-center justify-center px-2 text-xs font-semibold tracking-[0.2em] transition-colors ${
                      isCurrent ? "text-gold" : "text-ivory/60 hover:text-ivory"
                    }`
                  : `inline-flex min-h-11 items-center text-base font-medium transition-colors ${
                      isCurrent ? "text-gold" : "text-ivory/70 hover:text-ivory"
                    }`
              }
            >
              <span className="lane-underline">{variant === "compact" ? code.toUpperCase() : name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
