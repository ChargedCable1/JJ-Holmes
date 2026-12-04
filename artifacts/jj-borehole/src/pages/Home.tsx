import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Blog } from "@/components/sections/Blog";
import { Quote } from "@/components/sections/Quote";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";
import { ScrollNarrativeProvider } from "@/hooks/useScrollNarrative";

export default function Home() {
  return (
    <ScrollNarrativeProvider>
      <main className="min-h-screen bg-background flex flex-col relative w-full overflow-hidden">
        <Navbar />
        <Hero />
        <Services />
        <About />
        <Stats />
        <Gallery />
        <FeaturedProjects />
        <Pricing />
        <Testimonials />
        <Faq />
        <Blog />
        <Quote />
        <Footer />
        <FloatingWhatsApp />
      </main>
    </ScrollNarrativeProvider>
  );
}
