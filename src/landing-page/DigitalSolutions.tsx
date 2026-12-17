import { LandingHeader } from "./components/LandingHeader";
import { HeroSection } from "./components/HeroSection";
import { TrustSection } from "./components/TrustSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { ProductsSection } from "./components/ProductsSection";
import { IndustriesSection } from "./components/IndustriesSection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { WorkProcess } from "./components/WorkProcess";
import { TechnologySection } from "./components/TechnologySection";
import { FAQSection } from "./components/FAQSection";
import { ContactSection } from "./components/ContactSection";
import { LandingFooter } from "./components/LandingFooter";
import { StickyMobileCTA } from "./components/StickyMobileCTA";
import { LeadProvider } from "./components/CallbackForm";
import { services, email, phone } from "./data/services";
import { campaignUrl } from "./lib/config";
import s from "./styles/landing.module.css";

const schema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Symbosys",
  url: "https://www.symbosys.com/",
  logo: "https://www.symbosys.com/company/newlog.webp",
  telephone: phone, email,
  areaServed: "India",
  address: { "@type": "PostalAddress", addressLocality: "Ranchi", addressRegion: "Jharkhand", addressCountry: "IN" },
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Digital solutions", url: campaignUrl,
    itemListElement: services.flatMap(group => group.entries.map(([name, slug, description]) => ({
      "@type": "Offer", itemOffered: { "@type": "Service", name, description, url: "https://www.symbosys.com/service/" + slug },
    }))),
  },
};

export function DigitalSolutions() {
  return (
    <div className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LeadProvider>
        <LandingHeader />
        <main>
          <HeroSection />
          <TrustSection />
          <AboutSection />
          <ServicesSection />
          <ProductsSection />
          <IndustriesSection />
          <WhyChooseUs />
          <WorkProcess />
          <TechnologySection />
          <FAQSection />
          <ContactSection />
        </main>
        <LandingFooter />
        <StickyMobileCTA />
      </LeadProvider>
    </div>
  );
}
