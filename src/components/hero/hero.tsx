import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { VehicleDriveIn } from "@/components/vehicle-drive-in/vehicle-drive-in";
import { quoteHref } from "@/config/navigation";
import { vehicles } from "@/config/vehicles";
import { getDictionary } from "@/i18n/dictionaries";

const heroVehicle = "transit";

/**
 * Hero: value proposition, a CTA to the quote section with two short
 * assurances under it, and the white van.
 * - Phones: text → van cropped after the logo's R (bleeds off the right edge)
 *   → CTA. Tablets: same order, full van.
 * - Desktop (lg): text + CTA on the left (5 columns), a large van on the right
 *   (7 columns, reaching into the gutter), facing the content. The section
 *   clips horizontally, so the van drives in from the viewport edge without
 *   causing horizontal scroll.
 */
export async function Hero() {
  const dict = await getDictionary();
  const t = dict.hero;
  const van = dict.vehicleDriveIn[heroVehicle];
  const crop = { "--crop-end": vehicles[heroVehicle].cropEndPct / 100 } as CSSProperties;

  return (
    <section aria-labelledby="hero-title" className="overflow-x-clip pb-section pt-10 lg:pb-20 lg:pt-6">
      <Container className="grid gap-x-10 gap-y-8 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:content-center lg:items-center">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h1 id="hero-title" className="mt-4 text-heading-xl">
            {t.title}
          </h1>
          <p className="mt-5 max-w-prose text-body-lg text-fg-inverse-muted">{t.lead}</p>
        </div>

        <div className="-mr-gutter sm:mr-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mr-gutter">
          {/* Phones: wider than the screen so the visible part ends just after the R. */}
          <div style={crop} className="w-[calc(100%/var(--crop-end))] sm:w-full">
            <VehicleDriveIn
              vehicle={heroVehicle}
              priority
              autoPlay
              clip={false}
              labels={van}
              sizes="(min-width: 80rem) 760px, (min-width: 64rem) 60vw, (min-width: 40rem) 92vw, 125vw"
            />
          </div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
          <ButtonLink href={quoteHref} size="lg" arrow data-quote-bar-hide className="w-full sm:w-auto">
            {dict.header.cta}
          </ButtonLink>
          {/* What the button leads to, in two confirmed facts. */}
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-fg-inverse-muted">
            {t.assurances.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckIcon aria-hidden="true" weight="bold" className="size-4 shrink-0 text-fg-accent-inverse" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
