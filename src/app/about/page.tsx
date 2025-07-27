import AboutSectionAboutPage from "@/components/AboutSectionAboutPage";
import AboutHeroSection from "@/components/AboutHeroSection";
import VisionMissionSection from "@/components/VisionMissionSection";
import JourneySection from "@/components/JourneySection";
import TeamSection from "@/components/TeamSection";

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
