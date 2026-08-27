import Wrapper from "../components/Wrapper";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Tag from "../components/Tag";
import HoverAnimation from "./(components)/HoverAnimation";

export default function Home() {

  return (
    <>
      <Hero />

      <Projects />

      <section id="about" className="bg-black text-paper w-full py-4">
        <Wrapper>
          <Tag text="About placeholder" />
          <div className="flex justify-between items-center lg:min-h-[70svh] xl:min-h-[90svh] py-8 md:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-12 lg:gap-8 xl:gap-16 mt-8 md:mt-12">
              <div className="flex flex-col w-full justify-between h-full gap-10 md:gap-12 order-1 text-white">
               <p className="text-3xl sm:text-4xl xl:text-5xl leading-none max-w-xl">The space between thought and completion.</p>
               <p className="text-xs sm:text-sm leading-relaxed font-mono uppercase max-w-md"> We use AI generated images (slop) to explore, test and iterate on ideas. To build without overthinking and evolve without permission. <br />Placeholder gives your unfinished work a home.</p>
              </div>
              <div className="w-full h-72 sm:h-96 lg:h-full min-h-72 lg:order-last">
                <HoverAnimation />
              </div>
            </div>
          </div>
          {/* 
          <div className="w-full aspect-square md:aspect-video bg-paper mt-8 mb-12">

          </div> */}
        </Wrapper>
      </section>

      <Services />

    </>
  );
}
