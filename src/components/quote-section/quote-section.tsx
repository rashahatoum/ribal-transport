import { QuoteForm } from "@/components/quote-form/quote-form";
import { Container } from "@/components/ui/container";
import { businessPhone } from "@/config/contact";
import { sectionIds } from "@/config/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { addressLookupEnabled } from "@/lib/address-lookup";

/**
 * Quote section (`#quote`), directly after the hero. Intro on the left, the
 * multi-step form card on the right (desktop); stacked on smaller screens.
 */
export async function QuoteSection() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.quoteSection;

  return (
    <section
      id={sectionIds.quote}
      aria-labelledby="quote-title"
      className="border-t border-line-inverse py-section"
    >
      <Container className="grid grid-cols-1 items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h2 id="quote-title" className="mt-4 text-heading-xl">
            {t.title}
          </h2>
          <p className="mt-5 max-w-prose text-body-lg text-fg-inverse-muted">{t.lead}</p>
        </div>

        <QuoteForm
          labels={dict.quoteForm}
          whatsappNumber={businessPhone.number}
          // Read when the page is built: the key must be set before the build (D-072).
          addressLookupLanguage={addressLookupEnabled() ? locale : undefined}
        />
      </Container>
    </section>
  );
}
