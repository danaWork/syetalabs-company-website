import AboutSectionAboutPage from "@/components/about/AboutSectionAboutPage";
import AboutHeroSection from "@/components/about/AboutHeroSection";
import VisionMissionSection from "@/components/about/VisionMissionSection";
import JourneySection from "@/components/about/JourneySection";
import TeamSection from "@/components/about/TeamSection";

export default function AboutPage() {
  return (
    <div className="font-sans">
      <AboutHeroSection />
      <AboutSectionAboutPage />
      <VisionMissionSection />
      <JourneySection />
      <TeamSection />
    </div>
  );
}
