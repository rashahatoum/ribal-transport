import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export type LegalSection = {
  title: string;
  paragraphs: readonly string[];
  /** Optional bullet list, shown after the first paragraph. */
  items?: readonly string[];
};

type LegalDocumentProps = {
  eyebrow: string;
  title: string;
  /** "Last updated" line. */
  updated: string;
  intro: string;
  sections: readonly LegalSection[];
  /** Prefix section headings with 1., 2., … so sections can refer to each other. */
  numbered?: boolean;
  /** Values for `{name}` placeholders in the copy (e.g. `{kvk}`, `{phone}`). */
  values?: Readonly<Record<string, string>>;
  back: { href: string; label: string };
};

/**
 * Long-form legal page (privacy policy, terms and conditions): a light reading
 * panel with an intro and titled sections. All copy comes in through props.
 */
export function LegalDocument({ eyebrow, title, updated, intro, sections, numbered = false, values = {}, back }: LegalDocumentProps) {
  const fill = (text: string) => text.replace(/\{(\w+)\}/g, (placeholder, key: string) => values[key] ?? placeholder);

  return (
    <main id="main" tabIndex={-1} className="flex-1">
      <Container className="py-section">
        <article className="scheme-light mx-auto max-w-3xl rounded-panel bg-surface p-6 sm:p-10 lg:p-14">
          <p className="text-eyebrow text-fg-accent">{eyebrow}</p>
          <h1 className="mt-3 text-heading-xl">{title}</h1>
          <p className="mt-2 text-body-sm text-fg-muted">{updated}</p>
          <p className="mt-6 text-body-lg">{fill(intro)}</p>

          {/* Index keys: the lists are static, and text keys would repeat every paragraph in the page payload. */}
          {sections.map((section, index) => {
            const [lead, ...rest] = section.paragraphs;
            return (
              <section key={index} className="mt-10">
                <h2 className="text-heading-md">
                  {numbered ? `${index + 1}. ` : ""}
                  {section.title}
                </h2>
                {lead ? <p className="mt-3 text-body text-fg-muted">{fill(lead)}</p> : null}
                {section.items ? (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-body text-fg-muted marker:text-fg-accent">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{fill(item)}</li>
                    ))}
                  </ul>
                ) : null}
                {rest.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex} className="mt-3 text-body text-fg-muted">
                    {fill(paragraph)}
                  </p>
                ))}
              </section>
            );
          })}

          <Link href={back.href} className="group mt-12 inline-flex items-center gap-2 text-label text-fg-accent hover:underline">
            <ArrowLeftIcon aria-hidden="true" weight="bold" className="size-4 transition-transform group-hover:-translate-x-0.5" />
            {back.label}
          </Link>
        </article>
      </Container>
    </main>
  );
}
