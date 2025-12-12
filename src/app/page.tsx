import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/sections/HeroSection';
import GoalsSection from '@/sections/GoalsSection';
import ServicesSection from '@/sections/ServicesSection';
import HowWeWorkSection from '@/sections/HowWeWorkSection';
import WhyChooseSection from '@/sections/WhyChooseSection';
import CTASection from '@/sections/CTASection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <GoalsSection />
        <ServicesSection />
        <HowWeWorkSection />
        <WhyChooseSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
