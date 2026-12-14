import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import AboutSnapshot from "@/components/home/AboutSnapshot";
import ServicesSection from "@/components/home/ServicesSection";
import EventsSection from "@/components/home/EventsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import NewsSection from "@/components/home/NewsSection";
import PartnersSection from "@/components/home/PartnersSection";
import CtaSection from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSnapshot />
      <ServicesSection />
      <EventsSection />
      <TestimonialsSection />
      <NewsSection />
      <PartnersSection />
      <CtaSection />
    </>
  );
}
