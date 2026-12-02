import Hero from "./components/Hero";
import FeaturedWork from "./components/FeaturedWork";
import ProjectArchive from "./components/ProjectArchive";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedWork />
      <ProjectArchive />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
