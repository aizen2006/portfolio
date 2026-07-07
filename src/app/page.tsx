import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { Boot } from "@/components/sections/Boot";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Projects } from "@/components/sections/Projects";
import { AIShowcase } from "@/components/sections/AIShowcase";
import { Experience } from "@/components/sections/Experience";
import { Metrics } from "@/components/sections/Metrics";
import { Principles } from "@/components/sections/Principles";
import { Writing } from "@/components/sections/Writing";
import { Contact } from "@/components/sections/Contact";

// The full stack, top to bottom: boot → hero → about → capabilities →
// projects → AI → experience → metrics → principle → writing → contact.
export default function Home() {
  return (
    <>
      <Boot />
      <Nav />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Projects />
        <AIShowcase />
        <Experience />
        <Metrics />
        <Principles />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
