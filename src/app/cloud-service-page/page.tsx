import ServiceHeroSection from "@/components/cloud-services-page/ServiceHeroSection";
import ProvenProcessSection from "@/components/cloud-services-page/ProvenProcessSection";
import TechStackSection from "@/components/cloud-services-page/TechStackSection";
import CaseStudiesSection from "@/components/cloud-services-page/CaseStudiesSection";

export default function CloudServicePage() {
  return (
    <div className="font-sans">
      <ServiceHeroSection />
      <ProvenProcessSection />
      <TechStackSection />
      <CaseStudiesSection />
    </div>
  );
}
