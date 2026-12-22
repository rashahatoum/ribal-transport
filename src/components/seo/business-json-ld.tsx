import { businessEmail, businessPhone, company } from "@/config/contact";
import { ogImage, siteUrl } from "@/config/site";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

/**
 * schema.org structured data for search engines. Only confirmed company facts:
 * name, phone, email, KvK, coverage, services. No address, hours or ratings (not provided).
 */
export async function BusinessJsonLd() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  const data = {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    "@id": `${siteUrl}/#business`,
    name: company.name,
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/images/brand/ribal-logo.webp`,
    image: `${siteUrl}${ogImage.url}`,
    description: dict.metadata.description,
    telephone: `+${businessPhone.number}`,
    email: businessEmail,
    identifier: { "@type": "PropertyValue", propertyID: "KvK", value: company.kvk },
    areaServed: [{ "@type": "Country", name: "Netherlands" }, "International"],
    knowsAbout: Object.values(dict.services.items).map((item) => item.title),
    inLanguage: locale,
  };

  return (
    <script
      type="application/ld+json"
      // Static, trusted config data; "<" escaped so the payload cannot close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
