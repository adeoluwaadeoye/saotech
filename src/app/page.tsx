import Hero from "@/components/Hero";
import AboutPreview from "@/components/AboutPreview";
import ServicesPreview from "@/components/ServicePreview";
import ProjectsPreview from "@/components/ProjectPreview";
import Testimonials from "@/components/Testimonials";
import ContactPreview from "@/components/ContactPreview";
import ScrollingBanner from "@/components/ScrollingBanner";
import Cards from "@/components/Cards";
import CounterBase from "@/components/CounterBase";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <ScrollingBanner />
      <ServicesPreview />
      <ProjectsPreview />
      <Cards />
      <CounterBase />
      <Testimonials />
      <ContactPreview />
    </main>
  );
}
