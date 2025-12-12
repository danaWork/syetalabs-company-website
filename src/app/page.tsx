import Footer from "@/components/Footer";
import FloatingContactButton from "@/components/FloatingContactButton";
import HeroSection from "@/components/HeroSection";
import HowWeWork from "@/components/HowWeWork";
import OurGoalsSection from "@/components/OurGoalsSection";
import OurServicesSection from "@/components/OurServicesSection";
import CTABanner from "@/components/CTABanner";
import TopBar from "@/components/TopBar";
import WhyChooseSyetaLabs from "@/components/WhyChooseSyetaLabs";

export default function Home() {
  return (
    <div className="">
      <TopBar />
      <HeroSection />
      <OurGoalsSection />
      <OurServicesSection />
      <HowWeWork />
      <WhyChooseSyetaLabs />
      <CTABanner />
      <Footer />

      <FloatingContactButton
        startSectionId="our-goals-section"
        endSectionId="why-choose-us-section"
      />
    </div>
  );
}
