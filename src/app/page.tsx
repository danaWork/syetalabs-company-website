import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import GoalsSection from "@/components/GoalsSection";

export default function Home() {
  return (
    <div className="font-sans">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GoalsSection />
    </div>
  );
}
