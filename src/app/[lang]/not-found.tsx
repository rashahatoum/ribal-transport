import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { homeAnchor, quoteHref } from "@/config/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

/** 404 inside the site layout: says what happened and offers the two ways on. */
export default async function NotFound() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.notFound;

  return (
    <main id="main" tabIndex={-1} className="flex flex-1 items-center py-section">
      <Container>
        <div className="max-w-2xl border-l-2 border-dashed border-fg-accent-inverse/60 pl-6 sm:pl-8">
          <p className="text-eyebrow text-fg-accent-inverse">{t.code}</p>
          <h1 className="mt-4 text-heading-xl">{t.title}</h1>
          <p className="mt-5 text-body-lg text-fg-inverse-muted">{t.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/${locale}`} size="lg">
              {t.home}
            </ButtonLink>
            <ButtonLink href={homeAnchor(locale, quoteHref)} variant="outline" size="lg" arrow>
              {dict.header.cta}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </main>
  );
}
