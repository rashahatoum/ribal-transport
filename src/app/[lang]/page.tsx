import { AboutSection } from "@/components/about-section/about-section";
import { FaqSection } from "@/components/faq-section/faq-section";
import { Hero } from "@/components/hero/hero";
import { HowItWorksSection } from "@/components/how-it-works-section/how-it-works-section";
import { QuoteBar } from "@/components/quote-bar/quote-bar";
import { QuoteSection } from "@/components/quote-section/quote-section";
import { BusinessJsonLd } from "@/components/seo/business-json-ld";
import { ServicesSection } from "@/components/services-section/services-section";
import { WhyUsSection } from "@/components/why-us-section/why-us-section";

export default function Home() {
  return (
    <>
      <main id="main" tabIndex={-1} className="flex-1">
        <Hero />
        <QuoteSection />
        <ServicesSection />
        <HowItWorksSection />
        <WhyUsSection />
        <AboutSection />
        <FaqSection />
        <BusinessJsonLd />
      </main>
      <QuoteBar />
    </>
  );
}
