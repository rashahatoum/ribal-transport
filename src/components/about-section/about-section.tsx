import Image from "next/image";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { sectionIds } from "@/config/navigation";
import { vehicles } from "@/config/vehicles";
import { getDictionary } from "@/i18n/dictionaries";

/** Fleet order in the panel: the black van first, as on the company card. */
const fleet = ["sprinter", "transit"] as const;

/**
 * About & fleet (`#about`): who we are and how we work (left), and the two
 * vans on a dashed "road" line (right). Only confirmed facts: no founding
 * year, team size, statistics, capacities or certifications.
 */
export async function AboutSection() {
  const dict = await getDictionary();
  const t = dict.about;

  return (
    <section id={sectionIds.about} aria-labelledby="about-title" className="border-t border-line-inverse py-section">
      <Container className="grid grid-cols-1 items-center gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h2 id="about-title" className="mt-4 text-heading-xl">
            {t.title}
          </h2>
          <div className="mt-5 max-w-prose space-y-4 text-body-lg text-fg-inverse-muted">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <CheckList items={t.commitments} className="mt-8" />
        </div>

        <div className="rounded-panel bg-inverse-raised p-6 ring-1 ring-line-inverse sm:p-8">
          <h3 className="text-eyebrow text-fg-accent-inverse">{t.fleet.title}</h3>
          <p className="mt-3 text-body text-fg-inverse-muted">{t.fleet.text}</p>

          <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
            {fleet.map((key) => {
              const vehicle = vehicles[key];
              const item = t.fleet.vehicles[key];
              return (
                <li key={key}>
                  {/* Same box for both photos, aligned to the bottom, so both vans stand on one road line. */}
                  <div className="relative aspect-3/2 px-1 sm:px-2">
                    <div className="relative z-10 size-full">
                      <Image
                        src={vehicle.src}
                        fill
                        alt={dict.vehicleDriveIn[key].alt}
                        sizes="(min-width: 64rem) 260px, 45vw"
                        className="object-contain object-bottom"
                      />
                    </div>
                    {/* Road under the wheels, echoing the navbar's dashed line. */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0.5 border-t-2 border-dashed border-fg-accent-inverse/55"
                    />
                  </div>
                  <p className="mt-4 text-label text-fg-inverse">{item.name}</p>
                  <p className="text-body-sm text-fg-inverse-muted">{item.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
