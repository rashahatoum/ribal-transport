import type { CSSProperties } from "react";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { HandshakeIcon } from "@phosphor-icons/react/dist/ssr/Handshake";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { SlidersHorizontalIcon } from "@phosphor-icons/react/dist/ssr/SlidersHorizontal";
import { UserCheckIcon } from "@phosphor-icons/react/dist/ssr/UserCheck";
import { Container } from "@/components/ui/container";
import { IconCard } from "@/components/ui/icon-card";
import { getDictionary } from "@/i18n/dictionaries";

/** The six brand values from the company card (docs/content.md); keys map to `whyUs.values.*`. */
const values = [
  { key: "reliable", Icon: HandshakeIcon },
  { key: "punctual", Icon: ClockIcon },
  { key: "safe", Icon: ShieldCheckIcon },
  { key: "flexible", Icon: ArrowsClockwiseIcon },
  { key: "tailored", Icon: SlidersHorizontalIcon },
  { key: "professional", Icon: UserCheckIcon },
] as const;

/**
 * Why choose us: the card's slogan as heading, a short lead, and the six
 * values as plain icon items (1 / 2 columns; intro beside them on desktop).
 * Values only: no statistics, ratings or certifications.
 */
export async function WhyUsSection() {
  const dict = await getDictionary();
  const t = dict.whyUs;

  return (
    <section aria-labelledby="why-title" className="border-t border-line-inverse py-section">
      <Container className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-2">
        <div className="reveal">
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h2 id="why-title" className="mt-4 text-heading-xl">
            {t.titleLead} <span className="text-fg-accent-inverse lg:block">{t.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-prose text-body-lg text-fg-inverse-muted">{t.lead}</p>
        </div>

        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {values.map(({ key, Icon }, index) => (
            <li key={key} className="reveal" style={{ "--reveal-i": index % 2 } as CSSProperties}>
              <IconCard variant="plain" icon={<Icon aria-hidden="true" />} title={t.values[key].title} text={t.values[key].text} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
