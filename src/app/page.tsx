import Header from '@/components/Header';
import HeroSection from '@/sections/HeroSection';
import WhatWeDoSection from '@/sections/WhatWeDoSection';
import TeamsSection from '@/sections/TeamsSection';
import ProductsSection from '@/sections/ProductsSection';
import HowWeWorkSection from '@/sections/HowWeWorkSection';
import PastClientsSection from '@/sections/PastClientsSection';
import StorySection from '@/sections/StorySection';
import EventsSection from '@/sections/EventsSection';
import CTASection from '@/sections/CTASection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WhatWeDoSection />
        <TeamsSection />
        <ProductsSection />
        <HowWeWorkSection />
        <PastClientsSection />
        <StorySection />
        <EventsSection />
        <CTASection />
      </main>
    </>
  );
}
