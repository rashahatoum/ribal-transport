import type { Metadata } from "next";
import { LegalDocument } from "@/components/ui/legal-document";
import { businessEmail, businessPhone, company, companyAddressLine } from "@/config/contact";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { subpageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const { metaTitle, metaDescription } = dict.terms;
  return subpageMetadata({ locale, dict, path: "/terms", metaTitle, description: metaDescription });
}

/** Terms and conditions for quotes and transport; see decision log D-069. */
export default async function TermsPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.terms;

  return (
    <LegalDocument
      eyebrow={t.eyebrow}
      title={t.title}
      updated={t.updated}
      intro={t.intro}
      sections={t.sections}
      numbered
      values={{
        legalName: company.legalName,
        address: companyAddressLine,
        kvk: company.kvk,
        vat: company.vat,
        phone: businessPhone.display,
        email: businessEmail,
      }}
      back={{ href: `/${locale}`, label: dict.legal.back }}
    />
  );
}
