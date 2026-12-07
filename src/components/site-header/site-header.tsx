import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";

/** In-page section anchors, in landing-page order. Sections are not built yet. */
const navItems = [
  { key: "services", href: "#services" },
  { key: "howItWorks", href: "#how-it-works" },
  { key: "about", href: "#about" },
  { key: "faq", href: "#faq" },
] as const;

const quoteHref = "#quote";

export async function SiteHeader() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.header;

  return (
    <>
      <a
        href="#main"
        className="btn btn-primary btn-md fixed left-4 top-3 z-50 -translate-y-[calc(100%+1rem)] focus:translate-y-0"
      >
        {t.skipToContent}
      </a>

      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4 nav:pt-4">
        <div className="glass-inverse mx-auto flex h-16 max-w-page items-center gap-6 rounded-panel pl-4 pr-2 sm:pl-5 sm:pr-3 nav:h-[4.5rem] nav:gap-10 nav:pl-6">
          <Link href={`/${locale}`} aria-label={t.homeLabel} className="shrink-0">
            <Image
              src="/images/brand/ribal-logo-dark-transparent.webp"
              alt=""
              width={721}
              height={211}
              loading="eager"
              sizes="(min-width: 80rem) 151px, 123px"
              className="h-9 w-auto nav:h-11"
            />
          </Link>

          <nav aria-label={t.primaryNavLabel} className="hidden flex-1 justify-center nav:flex">
            <ul className="flex items-center gap-8 whitespace-nowrap">
              {navItems.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="lane-underline text-nav text-fg-inverse-muted transition-colors duration-(--duration-base) hover:text-fg-inverse"
                  >
                    {t.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-3 nav:ml-0 nav:gap-5">
            <div className="hidden nav:block">
              <LanguageSwitcher locale={locale} labels={t} variant="compact" />
            </div>

            <a href={quoteHref} className="group btn btn-primary btn-md hidden sm:inline-flex">
              {t.cta}
              <ArrowRightIcon aria-hidden="true" weight="bold" className="nudge-icon size-4" />
            </a>

            <MobileMenu openLabel={t.openMenu} closeLabel={t.closeMenu}>
              <div className="mx-auto flex min-h-full max-w-page flex-col px-gutter pb-8 pt-6">
                <nav aria-label={t.primaryNavLabel}>
                  <ol className="border-t border-line-inverse">
                    {navItems.map(({ key, href }, index) => (
                      <li key={key} className="border-b border-line-inverse">
                        <a href={href} className="group flex min-h-16 items-center gap-5 py-4">
                          <span aria-hidden="true" className="w-6 text-eyebrow tracking-[0.15em] text-fg-accent-inverse">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1 text-heading-lg">{t.nav[key]}</span>
                          <ArrowRightIcon
                            aria-hidden="true"
                            className="nudge-icon size-5 text-fg-inverse-muted transition-colors group-hover:text-fg-accent-inverse"
                          />
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="mt-8">
                  <p aria-hidden="true" className="mb-3 text-eyebrow text-fg-inverse-muted">{t.languageLabel}</p>
                  <LanguageSwitcher locale={locale} labels={t} variant="full" />
                </div>

                <a href={quoteHref} className="group btn btn-primary btn-lg mt-auto w-full">
                  {t.cta}
                  <ArrowRightIcon aria-hidden="true" weight="bold" className="nudge-icon size-5" />
                </a>
              </div>
            </MobileMenu>
          </div>
        </div>
      </header>
    </>
  );
}
