import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { LocaleLink } from "@/components/language-switcher/locale-link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { businessEmail, businessPhone, company } from "@/config/contact";
import { homeAnchor, primaryNav, quoteHref, sectionIds } from "@/config/navigation";
import { services } from "@/config/services";
import { localeCodes, locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

/** Copyright year; update yearly (kept static so pages stay fully prerendered). */
const COPYRIGHT_YEAR = 2026;

/**
 * Site footer on every page: a closing call-to-action band (quote + direct
 * WhatsApp), four columns (brand with the NIWO licence mark, site links,
 * services, contact with the business address) and a bottom bar (copyright with the registered name, KvK, VAT number,
 * privacy, terms, language). Opens with the dashed gold road
 * line that also closes the navbar.
 */
export async function SiteFooter() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.footer;
  const whatsappHref = `https://wa.me/${businessPhone.number}`;
  const linkClass = "text-body-sm text-fg-inverse-muted transition-colors duration-(--duration-base) hover:text-fg-inverse";

  return (
    <footer data-quote-bar-hide className="mt-auto border-t-2 border-dashed border-fg-accent-inverse/60 bg-inverse-raised/40">
      <Container>
        {/* Closing call to action */}
        <div className="flex flex-col gap-8 border-b border-line-inverse py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
          <div className="max-w-xl">
            <h2 className="text-heading-lg">{t.cta.title}</h2>
            <p className="mt-3 text-body-lg text-fg-inverse-muted">{t.cta.text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={homeAnchor(locale, quoteHref)} size="lg" arrow>
              {dict.header.cta}
            </ButtonLink>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">
              <WhatsappLogoIcon aria-hidden="true" weight="bold" className="size-5" />
              {t.cta.whatsapp}
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] lg:gap-12">
          <div>
            <Link href={`/${locale}`} aria-label={dict.header.homeLabel} className="inline-block">
              <Logo tone="dark" alt="" sizes="164px" className="h-12 w-auto" />
            </Link>
            <p className="mt-5 text-body text-fg-inverse">
              {t.sloganLead} <span className="text-fg-accent-inverse">{t.sloganAccent}</span>
            </p>
            <p className="mt-2 text-body-sm text-fg-inverse-muted">{t.coverage}</p>
            {/* NIWO's own mark (dark blue on light), so it sits on a light plate; artwork only scaled. */}
            <div className="mt-6 inline-block rounded-md bg-canvas px-3.5 py-2.5">
              <Image
                src="/images/certifications/niwo-eurovergunning.webp"
                alt={t.licenceAlt}
                width={441}
                height={246}
                sizes="101px"
                className="h-14 w-auto"
              />
            </div>
          </div>

          <nav aria-labelledby="footer-site">
            <h2 id="footer-site" className="text-eyebrow text-fg-accent-inverse">
              {t.siteTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {primaryNav.map(({ key, href }) => (
                <li key={key}>
                  <a href={homeAnchor(locale, href)} className={linkClass}>
                    {dict.header.nav[key]}
                  </a>
                </li>
              ))}
              <li>
                <a href={homeAnchor(locale, quoteHref)} className={linkClass}>
                  {dict.header.cta}
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="text-eyebrow text-fg-accent-inverse">
              {t.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {services.map(({ key }) => (
                <li key={key}>
                  <a href={homeAnchor(locale, `#${sectionIds.services}`)} className={linkClass}>
                    {dict.services.items[key].title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-eyebrow text-fg-accent-inverse">{t.contactTitle}</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-2.5 ${linkClass}`}>
                  <WhatsappLogoIcon aria-hidden="true" className="size-5 shrink-0 text-fg-accent-inverse" />
                  <span>
                    <span className="sr-only">{t.whatsappLabel}: </span>
                    {businessPhone.display}
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:+${businessPhone.number}`} className={`group inline-flex items-center gap-2.5 ${linkClass}`}>
                  <PhoneIcon aria-hidden="true" className="size-5 shrink-0 text-fg-accent-inverse" />
                  <span>
                    <span className="sr-only">{t.phoneLabel}: </span>
                    {businessPhone.display}
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${businessEmail}`} className={`group inline-flex items-center gap-2.5 ${linkClass}`}>
                  <EnvelopeSimpleIcon aria-hidden="true" className="size-5 shrink-0 text-fg-accent-inverse" />
                  <span>
                    <span className="sr-only">{t.emailLabel}: </span>
                    {businessEmail}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-body-sm text-fg-inverse-muted">
                <MapPinIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-fg-accent-inverse" />
                <address className="not-italic">
                  <span className="sr-only">{t.addressLabel}: </span>
                  {company.address.street}
                  <br />
                  {company.address.postalCode} {company.address.city}
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-line-inverse py-6 text-body-sm text-fg-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {company.legalName} · KvK {company.kvk} · {t.vatLabel} {company.vat}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={`/${locale}/privacy`} className="transition-colors duration-(--duration-base) hover:text-fg-inverse">
              {t.privacy}
            </Link>
            <Link href={`/${locale}/terms`} className="transition-colors duration-(--duration-base) hover:text-fg-inverse">
              {t.terms}
            </Link>
            <ul aria-label={dict.header.languageLabel} className="flex items-center gap-3">
              {locales.map((code) => (
                <li key={code}>
                  <LocaleLink
                    locale={code}
                    aria-current={code === locale ? "true" : undefined}
                    className={code === locale ? "text-label text-fg-inverse" : "text-label transition-colors hover:text-fg-inverse"}
                  >
                    {localeCodes[code]}
                    <span className="sr-only"> ({dict.header.languages[code]})</span>
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
