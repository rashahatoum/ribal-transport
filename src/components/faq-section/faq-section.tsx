import { Container } from "@/components/ui/container";
import { sectionIds } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { FaqSlider } from "./faq-slider";

/**
 * FAQ (`#faq`): intro and a slider of van-shaped cards. Answers only restate
 * confirmed facts and the real quote process (docs/content.md).
 */
export async function FaqSection() {
  const dict = await getDictionary();
  const t = dict.faq;

  return (
    <section id={sectionIds.faq} aria-labelledby="faq-title" className="border-t border-line-inverse py-section">
      <Container>
        <div className="reveal max-w-2xl">
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h2 id="faq-title" className="mt-4 text-heading-xl">
            {t.title}
          </h2>
          <p className="mt-5 text-body-lg text-fg-inverse-muted">{t.lead}</p>
        </div>

        <div className="mt-12 lg:mt-14">
          <FaqSlider items={t.items} labels={{ region: t.region, prev: t.prev, next: t.next, jump: t.jump }} />
        </div>
      </Container>
    </section>
  );
}
