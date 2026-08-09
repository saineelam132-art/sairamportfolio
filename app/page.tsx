import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Leadership from "@/components/Leadership";
import Nav from "@/components/Nav";
import PersistentBearing from "@/components/PersistentBearing";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Writing from "@/components/Writing";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-blueprint-500 focus:px-4 focus:py-2 focus:text-graphite-950"
      >
        Skip to content
      </a>
      <Nav />
      <PersistentBearing />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Leadership />
        <Writing />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
