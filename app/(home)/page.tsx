import Contact from "./sections/Contact";
import Drafts from "./sections/Drafts";
import Hero from "./sections/Hero";
import Manifesto from "./sections/Manifesto";
import Process from "./sections/Process";
import Projects from "./sections/Projects";
import Questions from "./sections/Questions";
import Services from "./sections/Services";
import Studio from "./sections/Studio";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Manifesto />
        <Projects />
        <Services />
        <Process />
        <Drafts />
        <Studio />
        <Questions />
        <Contact />
      </main>
    </>
  );
}
