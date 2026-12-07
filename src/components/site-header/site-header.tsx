import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { LanguageDropdown } from "@/components/language-switcher/language-dropdown";
import { LanguageList } from "@/components/language-switcher/language-list";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { primaryNav, quoteHref } from "@/config/navigation";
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

      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4 nav:pt-4">
        <div className="glass-inverse mx-auto flex h-16 max-w-page items-center gap-6 rounded-panel pl-4 pr-2 sm:pl-5 sm:pr-3 nav:h-[4.5rem] nav:gap-10 nav:pl-6">
          <Link href={`/${locale}`} aria-label={t.homeLabel} className="shrink-0">
            <Logo tone="dark" alt="" eager sizes="(min-width: 80rem) 151px, 123px" className="h-9 w-auto nav:h-11" />
          </Link>

          <nav aria-label={t.primaryNavLabel} className="hidden flex-1 justify-center nav:flex">
            <ul className="flex items-center gap-8 whitespace-nowrap">
              {primaryNav.map(({ key, href }) => (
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

          <div className="ml-auto flex items-center gap-3 nav:ml-0 nav:gap-4">
            <div className="hidden nav:block">
              <LanguageDropdown locale={locale} label={t.languageLabel} names={t.languages} />
            </div>

            <ButtonLink href={quoteHref} arrow className="hidden sm:inline-flex">
              {t.cta}
            </ButtonLink>

            <MobileMenu openLabel={t.openMenu} closeLabel={t.closeMenu}>
              <Container className="flex min-h-full flex-col pb-8 pt-6">
                <nav aria-label={t.primaryNavLabel}>
                  <ol className="border-t border-line-inverse">
                    {primaryNav.map(({ key, href }, index) => (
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

                <div className="mb-10 mt-10">
                  <LanguageList locale={locale} label={t.languageLabel} names={t.languages} />
                </div>

                <ButtonLink href={quoteHref} size="lg" arrow className="mt-auto w-full sm:hidden">
                  {t.cta}
                </ButtonLink>
              </Container>
            </MobileMenu>
          </div>
        </div>
      </header>
    </>
  );
}
