import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import Link from "next/link";
import { localeCodes, locales, type Locale } from "@/i18n/config";
import { cx } from "@/lib/cx";

type LanguageListProps = {
  locale: Locale;
  /** Visible group label, e.g. "Language" / "Taal". */
  label: string;
  /** Language self-names keyed by locale. */
  names: Record<Locale, string>;
};

/** Stacked language links for menus and footers on dark (inverse) surfaces. Server Component. */
export function LanguageList({ locale, label, names }: LanguageListProps) {
  return (
    <div>
      <p aria-hidden="true" className="mb-2 text-eyebrow text-fg-inverse-muted">
        {label}
      </p>
      <ul aria-label={label} className="border-t border-line-inverse">
        {locales.map((code) => {
          const isCurrent = code === locale;
          return (
            <li key={code} className="border-b border-line-inverse">
              <Link
                href={`/${code}`}
                hrefLang={code}
                lang={code}
                aria-current={isCurrent ? "true" : undefined}
                className={cx(
                  "flex min-h-12 items-center justify-between text-body-lg font-medium transition-colors duration-(--duration-base)",
                  isCurrent ? "text-fg-inverse" : "text-fg-inverse-muted hover:text-fg-inverse",
                )}
              >
                <span>
                  <span className="tracking-[0.08em]">{localeCodes[code]}</span>
                  <span className="sr-only"> ({names[code]})</span>
                </span>
                {isCurrent && <CheckIcon aria-hidden="true" weight="bold" className="size-5 text-fg-accent-inverse" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
