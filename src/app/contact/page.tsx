import ContactHeroSection from "@/components/dashboard/contact/ContactHeroSection";
import ContactFormSection from "@/components/dashboard/contact/ContactFormSection"

export default function Home() {
  return (
    <div className="font-sans">
        <ContactHeroSection />
        <ContactFormSection />
    </div>
  );
}
