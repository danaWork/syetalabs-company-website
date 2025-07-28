import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import GoalsSection from "@/components/GoalsSection";
import HomeHeader from '@/components/dashboard/home/HomeHeader';

export default function Home() {
  return (
    <div className="font-sans">
      {/* <HomeHeader /> */}
      <HeroSection />
      <AboutSection />
      <GoalsSection />
      <ServicesSection />
    </div>
  );
}
