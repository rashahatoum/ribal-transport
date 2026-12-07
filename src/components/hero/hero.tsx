import type { CSSProperties } from "react";
import { QuoteFormPreview } from "@/components/quote-form/quote-form-preview";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { VehicleDriveIn } from "@/components/vehicle-drive-in/vehicle-drive-in";
import { quoteHref, sectionIds } from "@/config/navigation";
import { vehicles } from "@/config/vehicles";
import { getDictionary } from "@/i18n/dictionaries";

const heroVehicle = "transit";

/**
 * Hero: value proposition, the white van and the quote form.
 * - Phones: text → van cropped after the logo's R (bleeds off the right edge)
 *   → CTA scrolling to the form → form. Tablets: same order, full van.
 * - Desktop (lg): text + form on the left, the full van on the right, facing
 *   the content. The section clips horizontally, so the van drives in from
 *   the viewport edge without causing horizontal scroll.
 */
export async function Hero() {
  const dict = await getDictionary();
  const t = dict.hero;
  const van = dict.vehicleDriveIn[heroVehicle];
  const crop = { "--crop-end": vehicles[heroVehicle].cropEndPct / 100 } as CSSProperties;

  return (
    <section aria-labelledby="hero-title" className="overflow-x-clip pb-section pt-10 lg:pt-14">
      <Container className="grid gap-x-12 gap-y-8 lg:grid-cols-2 lg:items-center">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h1 id="hero-title" className="mt-4 text-heading-xl">
            {t.title}
          </h1>
          <p className="mt-5 max-w-prose text-body-lg text-fg-inverse-muted">{t.lead}</p>
        </div>

        <div className="-mr-gutter sm:mr-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {/* Phones: wider than the screen so the visible part ends just after the R. */}
          <div style={crop} className="w-[calc(100%/var(--crop-end))] sm:w-full">
            <VehicleDriveIn
              vehicle={heroVehicle}
              priority
              autoPlay
              clip={false}
              labels={van}
              sizes="(min-width: 80rem) 600px, (min-width: 64rem) 46vw, (min-width: 40rem) 92vw, 125vw"
            />
          </div>
        </div>

        <ButtonLink href={quoteHref} size="lg" arrow className="w-full sm:w-auto sm:justify-self-start lg:hidden">
          {dict.header.cta}
        </ButtonLink>

        <QuoteFormPreview
          id={sectionIds.quote}
          labels={dict.quoteForm}
          className="lg:col-start-1 lg:row-start-2"
        />
      </Container>
    </section>
  );
}
