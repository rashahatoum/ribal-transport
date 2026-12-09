import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { LanguageDropdown } from "@/components/language-switcher/language-dropdown";
import { LanguageList } from "@/components/language-switcher/language-list";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { homeAnchor, primaryNav, quoteHref } from "@/config/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { MobileMenu } from "./mobile-menu";

export async function SiteHeader() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.header;

  return (
    <>
      <ButtonLink
        href="#main"
        className="fixed left-4 top-3 z-50 -translate-y-[calc(100%+1rem)] focus:translate-y-0"
      >
        {t.skipToContent}
      </ButtonLink>

      <header className="bar-ledger sticky top-0 z-40">
        <Container className="flex h-16 items-center gap-6 nav:h-20 nav:gap-10">
          <Link href={`/${locale}`} aria-label={t.homeLabel} className="shrink-0">
            <Logo tone="light" alt="" eager sizes="(min-width: 80rem) 164px, 137px" className="h-10 w-auto nav:h-12" />
          </Link>

          <nav aria-label={t.primaryNavLabel} className="hidden flex-1 justify-center nav:flex">
            <ul className="flex items-center gap-8 whitespace-nowrap">
              {primaryNav.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={homeAnchor(locale, href)}
                    className="lane-underline text-nav text-fg-muted transition-colors duration-(--duration-base) hover:text-fg"
                  >
                    {t.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-3 nav:ml-0 nav:gap-4">
            <div className="hidden nav:block">
              <LanguageDropdown locale={locale} label={t.languageLabel} names={t.languages} />
            </div>

            <ButtonLink href={homeAnchor(locale, quoteHref)} variant="inverse" arrow className="hidden sm:inline-flex">
              {t.cta}
            </ButtonLink>

            <MobileMenu openLabel={t.openMenu} closeLabel={t.closeMenu}>
              <Container className="flex min-h-full flex-col pb-8 pt-6">
                <nav aria-label={t.primaryNavLabel}>
                  <ol className="border-t border-line-inverse">
                    {primaryNav.map(({ key, href }, index) => (
                      <li key={key} className="border-b border-line-inverse">
                        <a href={homeAnchor(locale, href)} className="group flex min-h-16 items-center gap-5 py-4">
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

                <div className="mb-10 mt-10">
                  <LanguageList locale={locale} label={t.languageLabel} names={t.languages} />
                </div>

                <ButtonLink href={homeAnchor(locale, quoteHref)} size="lg" arrow className="mt-auto w-full sm:hidden">
                  {t.cta}
                </ButtonLink>
              </Container>
            </MobileMenu>
          </div>
        </Container>
      </header>
    </>
  );
}
