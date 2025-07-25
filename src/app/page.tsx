import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import GoalsSection from "@/components/GoalsSection";

export default function Home() {
  return (
    <div className="font-sans">
      <HeroSection />
      <AboutSection />
      <GoalsSection />
    </div>
  );
}
