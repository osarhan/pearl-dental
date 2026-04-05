import Hero from "@/components/home/Hero";
import ValueProps from "@/components/home/ValueProps";
import ServicesOverview from "@/components/home/ServicesOverview";
import Testimonials from "@/components/home/Testimonials";
import Team from "@/components/home/Team";
import Amenities from "@/components/home/Amenities";
import Insurance from "@/components/home/Insurance";
import CTASection from "@/components/home/CTASection";
import ContactSection from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <ServicesOverview />
      <Testimonials />
      <Team />
      <Amenities />
      <Insurance />
      <CTASection />
      <ContactSection />
    </>
  );
}
