import { CameraIcon } from "@phosphor-icons/react/dist/ssr/Camera";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { ThumbsUpIcon } from "@phosphor-icons/react/dist/ssr/ThumbsUp";
import { QuoteForm } from "@/components/quote-form/quote-form";
import { Container } from "@/components/ui/container";
import { businessPhone } from "@/config/contact";
import { sectionIds } from "@/config/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { addressLookupEnabled } from "@/lib/address-lookup";

/** Icons for `quoteSection.points`, in the same order: reply time, the customer decides, photos. */
const pointIcons = [ClockIcon, ThumbsUpIcon, CameraIcon] as const;

/**
 * Quote section (`#quote`), directly after the hero. Desktop: intro and a
 * short list of what to expect on the left, the multi-step form card on the
 * right. Smaller screens: intro, form, then the list, so nothing pushes the
 * form further down.
 */
export async function QuoteSection() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.quoteSection;

  return (
    <section
      id={sectionIds.quote}
      aria-labelledby="quote-title"
      data-quote-bar-hide
      className="border-t border-line-inverse py-section"
    >
      <Container className="grid grid-cols-1 items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-[auto_1fr]">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h2 id="quote-title" className="mt-4 text-heading-xl">
            {t.title}
          </h2>
          <p className="mt-5 max-w-prose text-body-lg text-fg-inverse-muted">{t.lead}</p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <QuoteForm
            labels={dict.quoteForm}
            whatsappNumber={businessPhone.number}
            // Read when the page is built: the key must be set before the build (D-072).
            addressLookupLanguage={addressLookupEnabled() ? locale : undefined}
          />
        </div>

        <ul className="border-t border-line-inverse lg:col-start-1 lg:row-start-2">
          {t.points.map((point, index) => {
            const Icon = pointIcons[index % pointIcons.length];
            return (
              <li key={point.title} className="flex gap-4 border-b border-line-inverse py-5">
                <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-fg-accent-inverse" />
                <div>
                  <p className="text-label text-fg-inverse">{point.title}</p>
                  <p className="mt-1 text-body-sm text-fg-inverse-muted">{point.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
