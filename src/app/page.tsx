import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Certifications } from "@/components/Certifications";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { PetalField } from "@/components/PetalField";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-16 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-bloom focus:px-4 focus:py-2 focus:text-onbloom"
      >
        Skip to content
      </a>
      <PetalField />
      <Navigation />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
