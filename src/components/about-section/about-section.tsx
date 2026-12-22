import Image from "next/image";
import type { CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { sectionIds } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * About (`#about`): the owner's photo (driver delivering at the door, both
 * vans behind) beside the owner-supplied text, closing with the brand line.
 * Phones: photo above the text in its full 16:9 frame. Desktop: photo fills
 * the column height, cropped towards the driver and the door.
 */
export async function AboutSection() {
  const dict = await getDictionary();
  const t = dict.about;

  return (
    <section id={sectionIds.about} aria-labelledby="about-title" className="border-t border-line-inverse py-section">
      <Container className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-2 lg:items-stretch">
        <div className="reveal relative aspect-video overflow-hidden rounded-panel shadow-lg ring-1 ring-line-inverse lg:aspect-auto lg:min-h-[32rem]">
          <Image
            src="/images/about/ribal-delivery-doorstep.webp"
            alt={t.imageAlt}
            fill
            sizes="(min-width: 80rem) 600px, (min-width: 64rem) 46vw, 92vw"
            className="object-cover object-[62%_center]"
          />
        </div>

        <div className="reveal lg:py-4" style={{ "--reveal-i": 1 } as CSSProperties}>
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h2 id="about-title" className="mt-4 text-heading-xl">
            {t.titleLead} <span className="text-fg-accent-inverse">{t.titleAccent}</span>
          </h2>
          <div className="mt-6 max-w-prose space-y-4 text-body-lg text-fg-inverse-muted">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 border-l-2 border-fg-accent-inverse pl-5 text-heading-sm text-fg-inverse">{t.closing}</p>
        </div>
      </Container>
    </section>
  );
}
