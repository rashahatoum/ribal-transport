import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { businessPhone, company } from "@/config/contact";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const { metaTitle, metaDescription } = dict.privacy;
  return {
    title: metaTitle,
    ...pageMetadata({
      locale,
      dict,
      path: "/privacy",
      title: `${metaTitle} | ${dict.metadata.title}`,
      description: metaDescription,
    }),
  };
}

/** Fills `{kvk}` and `{phone}` placeholders from the central contact config. */
function fill(text: string): string {
  return text.replace("{kvk}", company.kvk).replace("{phone}", businessPhone.display);
}

/** Privacy statement (DRAFT, pending review by the owner; see decision log). */
export default async function PrivacyPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.privacy;

  return (
    <main id="main" tabIndex={-1} className="flex-1">
      <Container className="py-section">
        <article className="scheme-light mx-auto max-w-3xl rounded-panel bg-surface p-6 sm:p-10 lg:p-14">
          <p className="text-eyebrow text-fg-accent">{t.eyebrow}</p>
          <h1 className="mt-3 text-heading-xl">{t.title}</h1>
          <p className="mt-2 text-body-sm text-fg-muted">{t.updated}</p>
          <p className="mt-6 text-body-lg">{t.intro}</p>

          {t.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-heading-md">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-body text-fg-muted">
                  {fill(paragraph)}
                </p>
              ))}
            </section>
          ))}

          <Link
            href={`/${locale}`}
            className="group mt-12 inline-flex items-center gap-2 text-label text-fg-accent hover:underline"
          >
            <ArrowLeftIcon aria-hidden="true" weight="bold" className="size-4 transition-transform group-hover:-translate-x-0.5" />
            {t.back}
          </Link>
        </article>
      </Container>
    </main>
  );
}
