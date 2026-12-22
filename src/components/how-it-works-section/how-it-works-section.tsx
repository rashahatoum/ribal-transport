import { CalendarCheckIcon } from "@phosphor-icons/react/dist/ssr/CalendarCheck";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
import { NotePencilIcon } from "@phosphor-icons/react/dist/ssr/NotePencil";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { StepTimeline } from "@/components/ui/step-timeline";
import { quoteHref, sectionIds } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";

/** Step order matches the real quote flow; keys map to `howItWorks.steps.*`. */
const steps = [
  { key: "request", Icon: NotePencilIcon },
  { key: "send", Icon: WhatsappLogoIcon },
  { key: "quote", Icon: ChatCircleTextIcon },
  { key: "confirm", Icon: CalendarCheckIcon },
] as const;

/** How it works (`#how-it-works`): intro, four-step timeline, CTA to the quote form. */
export async function HowItWorksSection() {
  const dict = await getDictionary();
  const t = dict.howItWorks;

  return (
    <section id={sectionIds.howItWorks} aria-labelledby="how-title" className="border-t border-line-inverse py-section">
      <Container>
        <div className="reveal max-w-2xl">
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h2 id="how-title" className="mt-4 text-heading-xl">
            {t.title}
          </h2>
          <p className="mt-5 text-body-lg text-fg-inverse-muted">{t.lead}</p>
        </div>

        <StepTimeline
          className="mt-12 lg:mt-16"
          steps={steps.map(({ key, Icon }) => ({
            icon: <Icon aria-hidden="true" />,
            title: t.steps[key].title,
            text: t.steps[key].text,
          }))}
        />

        <ButtonLink href={quoteHref} size="lg" arrow className="mt-12 w-full sm:w-auto lg:mt-16">
          {dict.header.cta}
        </ButtonLink>
      </Container>
    </section>
  );
}
