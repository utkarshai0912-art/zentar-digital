import Hero from "@/components/sections/Hero";
import TrustedCompanies from "@/components/sections/TrustedCompanies";
import Services from "@/components/sections/Services";
import AIShowcase from "@/components/sections/AIShowcase";
import HowItWorks from "@/components/sections/HowItWorks";
import AIVoiceDemo from "@/components/sections/AIVoiceDemo";
import DashboardShowcase from "@/components/sections/DashboardShowcase";
import IndustrySolutions from "@/components/sections/IndustrySolutions";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Pricing from "@/components/sections/Pricing";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <Services />
      <Stats />
      <HowItWorks />
      <AIShowcase />
      <AIVoiceDemo />
      <DashboardShowcase />
      <IndustrySolutions />
      <WhyChooseUs />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
    </>
  );
}
