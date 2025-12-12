<<<<<<< Updated upstream
<<<<<<< Updated upstream
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/sections/HeroSection';
import GoalsSection from '@/sections/GoalsSection';
import ServicesSection from '@/sections/ServicesSection';
import HowWeWorkSection from '@/sections/HowWeWorkSection';
import WhyChooseSection from '@/sections/WhyChooseSection';
import CTASection from '@/sections/CTASection';
||||||| Stash base
import Image from "next/image";
=======
import Footer from "@/components/Footer";
import FloatingContactButton from "@/components/FloatingContactButton";
import HeroSection from "@/components/HeroSection";
import HowWeWork from "@/components/HowWeWork";
import OurGoalsSection from "@/components/OurGoalsSection";
import OurServicesSection from "@/components/OurServicesSection";
import CTABanner from "@/components/CTABanner";
import TopBar from "@/components/TopBar";
import WhyChooseSyetaLabs from "@/components/WhyChooseSyetaLabs";
>>>>>>> Stashed changes
||||||| Stash base
import Image from "next/image";
=======
import Footer from "@/components/Footer";
import FloatingContactButton from "@/components/FloatingContactButton";
import HeroSection from "@/components/HeroSection";
import HowWeWork from "@/components/HowWeWork";
import OurGoalsSection from "@/components/OurGoalsSection";
import OurServicesSection from "@/components/OurServicesSection";
import CTABanner from "@/components/CTABanner";
import TopBar from "@/components/TopBar";
import WhyChooseSyetaLabs from "@/components/WhyChooseSyetaLabs";
>>>>>>> Stashed changes

export default function Home() {
  return (
<<<<<<< Updated upstream
<<<<<<< Updated upstream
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
||||||| Stash base
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
              src/app/page.tsx
            </code>
            .
          </li>
          <li className="tracking-[-.01em]">
            Save and see your changes instantly.
          </li>
        </ol>
||||||| Stash base
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
              src/app/page.tsx
            </code>
            .
          </li>
          <li className="tracking-[-.01em]">
            Save and see your changes instantly.
          </li>
        </ol>
=======
    <div className="">
      <TopBar />
      <HeroSection />
      <OurGoalsSection />
      <OurServicesSection />
      <HowWeWork />
      <WhyChooseSyetaLabs />
      <CTABanner />
      <Footer />
>>>>>>> Stashed changes

      <FloatingContactButton
        startSectionId="our-goals-section"
        endSectionId="why-choose-us-section"
      />
    </div>
=======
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
>>>>>>> Stashed changes
  );
}
