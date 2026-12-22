import type { Metadata } from "next";
import { LegalDocument } from "@/components/ui/legal-document";
import { businessEmail, businessPhone, company, companyAddressLine } from "@/config/contact";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { subpageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const { metaTitle, metaDescription } = dict.privacy;
  return subpageMetadata({ locale, dict, path: "/privacy", metaTitle, description: metaDescription });
}

/** Privacy policy (GDPR/AVG); see decision log D-068. */
export default async function PrivacyPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.privacy;

  return (
    <LegalDocument
      eyebrow={t.eyebrow}
      title={t.title}
      updated={t.updated}
      intro={t.intro}
      sections={t.sections}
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
