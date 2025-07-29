import ServiceHeroSection from "@/components/mobile-services-page/ServiceHeroSection";
import ProvenProcessSection from "@/components/mobile-services-page/ProvenProcessSection";
import TechStackSection from "@/components/mobile-services-page/TechStackSection";
import CaseStudiesSection from "@/components/mobile-services-page/CaseStudiesSection";

export default function MobileServicePage() {
  return (
    <div className="font-sans">
      <ServiceHeroSection />
      <ProvenProcessSection />
      <TechStackSection />
      <CaseStudiesSection />
    </div>
  );
}
