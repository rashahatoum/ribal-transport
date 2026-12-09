import { Hero } from "@/components/hero/hero";
import { QuoteSection } from "@/components/quote-section/quote-section";
import { ServicesSection } from "@/components/services-section/services-section";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="flex-1">
      <Hero />
      <QuoteSection />
      <ServicesSection />
    </main>
  );
}
