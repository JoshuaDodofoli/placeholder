import Blank from "@/app/components/Blank";
import { SlideUnder } from "@/app/components/Drift";
import Frame from "@/app/components/Frame";
import Handwriting from "@/app/components/Handwriting";
import Navbar from "@/app/components/navbar/Navbar";
import Rise from "@/app/components/Rise";
import Tilt from "@/app/components/Tilt";
import Wordmark from "@/app/components/Wordmark";
import Image from "next/image";

const Photo = () => (
  <Image src="/images/Photography/img4.webp" alt="" fill preload sizes="(max-width: 768px) 56vw, 360px" className="object-cover" />
);

const Hero = () => {
  return (
    <header id="home" className="bg-blush">
      <SlideUnder>
      <Frame className="flex flex-col md:min-h-[62.5vw] min-[1760px]:min-h-[1100px]">
        <Navbar onHome />
        <h1 className="sr-only">Placeholder</h1>

        {/* Sizes in cqw follow the width of the name, so everything scales together. */}
        <div className="@container relative mt-1 md:mt-[3.6vw] min-[1760px]:mt-16">
          <div className="md:hidden">
            <Wordmark name="placeSmall" className="w-full" />
            <Blank className="my-3 aspect-[358/270] bg-white">
              <Tilt rotate={6} delay={0.7} className="absolute left-[28%] top-[3%] h-[92.6%] w-[55.9%]"><Photo /></Tilt>
            </Blank>
            <Wordmark name="holderSmall" delay={0.25} className="w-full" />
          </div>
          <div className="hidden md:block">
            <div className="flex items-start justify-between">
              <Wordmark name="place" className="w-[70.1cqw]" />
              <Blank className="-mt-[1.7cqw] aspect-[400/348] w-[28.7cqw] bg-white">
                <Tilt rotate={6} delay={0.7} className="absolute -top-[1.1%] left-[15.5%] h-[104%] w-[72.5%]"><Photo /></Tilt>
              </Blank>
            </div>
            <Wordmark name="holder" delay={0.25} className="relative -mt-[1.4cqw] w-full" />
          </div>
          <Handwriting delay={1.1} className="left-[6.7%] top-[96.5%] -rotate-[5deg] text-[17.5cqw] text-crimson md:left-[32%] md:top-[46%] md:-rotate-[6deg] md:text-[9.5cqw]">
            your idea here
          </Handwriting>
        </div>

        <div className="mt-24 flex items-end justify-between pb-5 text-2xl leading-[1.15] md:mt-auto md:pb-7 md:pt-10 lg:text-[2rem] lg:leading-[1.15]">
          <Rise delay={0.8} className="tracking-[-0.02em]">A design studio for things<br />that aren’t finished yet.</Rise>
          <Rise delay={0.9} className="hidden tracking-[-0.02em] md:block">Photography, logos,<br />illustration, graphic<br />and motion design</Rise>
        </div>
      </Frame>
      </SlideUnder>
    </header>
  );
};

export default Hero;
