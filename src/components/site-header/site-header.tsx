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

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="square" />
    </svg>
  );
}

export async function SiteHeader() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.header;
  const home = `/${locale}`;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-gold font-semibold text-olive-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:px-4 focus:py-3"
      >
        {t.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-gold/15 bg-olive-950 text-ivory">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:px-8 nav:h-20 nav:gap-10">
          <Link href={home} aria-label={t.homeLabel} className="shrink-0">
            <Image
              src="/images/brand/ribal-logo-dark-transparent.webp"
              alt=""
              width={721}
              height={211}
              loading="eager"
              sizes="(min-width: 80rem) 164px, 137px"
              className="h-10 w-auto nav:h-12"
            />
          </Link>

          <nav aria-label={t.primaryNavLabel} className="hidden flex-1 justify-center nav:flex">
            <ul className="flex items-center gap-8 whitespace-nowrap">
              {navItems.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="lane-underline text-[0.9375rem] font-medium text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {t.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-4 nav:ml-0 nav:gap-6">
            <div className="hidden nav:block">
              <LanguageSwitcher locale={locale} labels={t} variant="compact" />
            </div>

            <a
              href={quoteHref}
              className="group hidden h-11 items-center gap-3 rounded-[2px] bg-gold px-5 text-sm font-semibold tracking-wide text-olive-950 transition-colors hover:bg-gold-soft sm:inline-flex"
            >
              {t.cta}
              <ArrowIcon />
            </a>

            <MobileMenu openLabel={t.openMenu} closeLabel={t.closeMenu}>
              <div className="mx-auto flex min-h-full max-w-7xl flex-col px-5 pb-10 pt-6 sm:px-8">
                <nav aria-label={t.primaryNavLabel}>
                  <ol className="border-t border-ivory/10">
                    {navItems.map(({ key, href }, index) => (
                      <li key={key} className="border-b border-ivory/10">
                        <a
                          href={href}
                          className="group flex min-h-16 items-baseline gap-5 py-4 text-2xl font-semibold tracking-tight text-ivory"
                        >
                          <span aria-hidden="true" className="w-6 text-xs font-semibold tracking-[0.2em] text-gold">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            {t.nav[key]}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="mt-8">
                  <LanguageSwitcher locale={locale} labels={t} variant="full" />
                </div>

                <a
                  href={quoteHref}
                  className="group mt-auto inline-flex h-14 items-center justify-center gap-3 rounded-[2px] bg-gold px-6 text-base font-semibold text-olive-950 transition-colors hover:bg-gold-soft"
                >
                  {t.cta}
                  <ArrowIcon />
                </a>
              </div>
            </MobileMenu>
          </div>
        </div>
      </header>
    </>
  );
}
