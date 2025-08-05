import CareerHeroSection from "@/components/careers/CareerHeroSection";
import CompanyValuesSection from "@/components/careers/CompanyValuesSection";
import BehindScenesSection from "@/components/careers/BehindScenesSection";
import TestimonialsSection from "@/components/careers/TestimonialsSection";
import RecruitmentProcessSection from "@/components/careers/RecruitmentProcessSection";
import OpenPositionsSection from "@/components/careers/OpenPositionsSection";

export default function Careers() {
    return (
        <div className="font-sans">
            <CareerHeroSection />
            <CompanyValuesSection />
            <BehindScenesSection />
            <TestimonialsSection />
            <RecruitmentProcessSection />
            <OpenPositionsSection />
        </div>
    )
}