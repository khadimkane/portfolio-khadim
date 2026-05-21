import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Formation from "./components/Formation";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Gallery from "./components/Gallery";
import ParticlesBackground from "./components/ParticlesBackground";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>

      <ParticlesBackground />

      <Navbar />

      <Hero />

      <About />

      <Formation />

      <Skills />

      <Projects />

      <Gallery />

      <Contact />

      <Footer />

    </main>
  );
}