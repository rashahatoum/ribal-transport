import type { CSSProperties } from "react";
import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { CouchIcon } from "@phosphor-icons/react/dist/ssr/Couch";
import { HouseIcon } from "@phosphor-icons/react/dist/ssr/House";
import { PackageIcon } from "@phosphor-icons/react/dist/ssr/Package";
import { TruckIcon } from "@phosphor-icons/react/dist/ssr/Truck";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconCard } from "@/components/ui/icon-card";
import { quoteHref, sectionIds } from "@/config/navigation";
import { services, type ServiceIcon } from "@/config/services";
import { getDictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/cx";

const icons: Record<ServiceIcon, typeof CouchIcon> = {
  Couch: CouchIcon,
  Package: PackageIcon,
  Truck: TruckIcon,
  House: HouseIcon,
  Briefcase: BriefcaseIcon,
};

/**
 * Services (`#services`): intro, the five confirmed services as icon cards
 * (1 column on phones, 2 on tablets with the last one full width, 5 on
 * desktop), each a link to the quote form, and a closing line with a CTA to
 * the quote form.
 */
export async function ServicesSection() {
  const dict = await getDictionary();
  const t = dict.services;

  return (
    <section id={sectionIds.services} aria-labelledby="services-title" className="border-t border-line-inverse py-section">
      <Container>
        <div className="reveal max-w-2xl">
          <p className="text-eyebrow text-fg-accent-inverse">{t.eyebrow}</p>
          <h2 id="services-title" className="mt-4 text-heading-xl">
            {t.title}
          </h2>
          <p className="mt-5 text-body-lg text-fg-inverse-muted">{t.lead}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-5">
          {services.map(({ key, icon, goodsType }, index) => {
            const Icon = icons[icon];
            const item = t.items[key];
            return (
              <li
                key={key}
                className={cx("reveal", index === services.length - 1 && "sm:col-span-2 lg:col-span-1")}
                style={{ "--reveal-i": index } as CSSProperties}
              >
                {/* The whole card leads to the quote form, which then starts with this kind of goods. */}
                <IconCard
                  icon={<Icon aria-hidden="true" />}
                  title={item.title}
                  text={item.text}
                  link={{ href: quoteHref, "data-quote-goods": goodsType }}
                  linkHint={dict.header.cta}
                  className="h-full"
                />
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-5 border-t border-line-inverse pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-body text-fg-inverse-muted">{t.closing}</p>
          <ButtonLink href={quoteHref} size="lg" arrow className="w-full sm:w-auto">
            {dict.header.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
