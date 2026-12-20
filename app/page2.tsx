import { AboutSection } from "@/components/about-section";
import ArbitrationSection from "@/components/arbitration-section";
import AreasSection from "@/components/areas-section";
import ContactSection from "@/components/contact-section";
import DifferentialsSection from "@/components/differentials-section";
import { FAQSection } from "@/components/faq-section";
import HeroSection from "@/components/hero";
import SolicitoriaSection from "@/components/solicitadoria-section";

export default function Home() {
  return (
    <div>
      {/* <Navbar /> */}
      <HeroSection />
      {/* <HeroSection /> */}
      {/* <Services /> */}

      <SolicitoriaSection />

      <AreasSection />

      <AboutSection />

      <DifferentialsSection />

      <ArbitrationSection />

      <FAQSection />

      <ContactSection />

      {/* <Footer /> */}

    </div>
  );
}
