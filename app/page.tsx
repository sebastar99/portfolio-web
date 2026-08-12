import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import CTA from "@/sections/CTA";
import Differentiator from "@/sections/Differentiator";
import Education from "@/sections/Education";
import Experience from "@/sections/Experience";
import Hero from "@/sections/Hero";
import ITSupport from "@/sections/ITSupport";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import WebDevelopment from "@/sections/WebDevelopment";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Differentiator />
        <Skills />
        <ITSupport />
        <WebDevelopment />
        <Projects />
        <Experience />
        <Education />
        <About />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
