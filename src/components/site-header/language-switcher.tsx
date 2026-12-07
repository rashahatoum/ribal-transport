import { GlobeSimpleIcon } from "@phosphor-icons/react/dist/ssr/GlobeSimple";
import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type LanguageSwitcherProps = {
  locale: Locale;
  labels: Dictionary["header"];
  /** `compact`: globe + locale codes (desktop bar). `full`: full-width with language names (mobile menu). */
  variant: "compact" | "full";
};

/** Segmented control: each language is a link; the current one is the raised segment. */
export function LanguageSwitcher({ locale, labels, variant }: LanguageSwitcherProps) {
  const compact = variant === "compact";

  return (
    <div
      className={`flex items-center rounded-control bg-fg-inverse/6 p-1 ring-1 ring-fg-inverse/12 ring-inset ${
        compact ? "gap-0.5" : "w-full gap-1"
      }`}
    >
      {compact && (
        <GlobeSimpleIcon aria-hidden="true" className="mx-1.5 size-4 shrink-0 text-fg-inverse-muted" />
      )}
      <ul aria-label={labels.languageLabel} className={`flex ${compact ? "gap-0.5" : "flex-1 gap-1"}`}>
        {locales.map((code) => {
          const isCurrent = code === locale;
          const name = labels.languages[code];

          return (
            <li key={code} className={compact ? undefined : "flex-1"}>
              <Link
                href={`/${code}`}
                hrefLang={code}
                lang={code}
                aria-current={isCurrent ? "true" : undefined}
                aria-label={compact ? name : undefined}
                className={`flex items-center justify-center rounded-[7px] transition-colors duration-(--duration-base) ${
                  compact ? "h-8 min-w-10 px-2.5 text-eyebrow tracking-[0.14em]" : "h-11 w-full text-label"
                } ${
                  isCurrent
                    ? "bg-fg-inverse/14 text-fg-inverse"
                    : "text-fg-inverse-muted hover:bg-fg-inverse/6 hover:text-fg-inverse"
                }`}
              >
                {compact ? code.toUpperCase() : name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
