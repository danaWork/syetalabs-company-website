import ServiceHeroSection from "@/components/web-service-page/ServiceHeroSection";
import ProvenProcessSection from "@/components/web-service-page/ProvenProcessSection";
import TechStackSection from "@/components/web-service-page/TechStackSection";
import CaseStudiesSection from "@/components/web-service-page/CaseStudiesSection";

export default function ServicePage() {
  return (
    <div className="font-sans">
      <ServiceHeroSection />
      <ProvenProcessSection />
      <TechStackSection />
      <CaseStudiesSection />
    </div>
  );
}
