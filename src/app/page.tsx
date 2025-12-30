import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/sections/HeroSection';
import VisionMissionSection from '@/sections/VisionMissionSection';
import GoalsSection from '@/sections/GoalsSection';
import ServicesSection from '@/sections/ServicesSection';
import TrustedBySection from '@/sections/TrustedBySection';
import WhyChooseSection from '@/sections/WhyChooseSection';
import EventsSection from '@/sections/EventsSection';
import CTASection from '@/sections/CTASection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <VisionMissionSection />
        <GoalsSection />
        <ServicesSection />
        <TrustedBySection />
        <WhyChooseSection />
        <EventsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
