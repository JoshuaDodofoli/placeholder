import Blank from "@/app/components/Blank";
import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import Tilt from "@/app/components/Tilt";
import Handwriting from "@/app/components/Handwriting";
import Image from "next/image";

const steps = [
  {
    name: "Sketch",
    text: "You tell us what’s missing. We draw it badly, fast, and more than once.",
  },
  {
    name: "Shape",
    text: "We pick one direction together and push until it stops feeling safe.",
    filling: <Handwriting className="left-[14%] top-[38%] -rotate-[8deg] text-[23cqw] text-crimson">warmer...</Handwriting>,
  },
  {
    name: "Ship",
    text: "You get finished files, and a short guide so nobody has to guess.",
    filling: <Tilt rotate={0} delay={1} className="absolute inset-0"><Image src="/images/Graphic-design/img3.webp" alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /></Tilt>,
  },
];

const Process = () => {
  return (
    <section className="pb-[5.5rem] md:pb-36">
      <Frame>
        <Rise as="h2" className="display">How a blank<br />gets filled</Rise>
        <ol className="mt-10 grid gap-10 md:mt-[4.5rem] md:grid-cols-3 md:gap-4">
          {steps.map(({ name, text, filling }, idx) => (
            <li key={name}>
              <Blank delay={idx * 0.2} className="@container h-[380px] overflow-hidden md:aspect-[453/520] md:h-auto">{filling}</Blank>
              <h3 className="mb-2 mt-6 font-display text-[2.5rem] font-black leading-none tracking-[-0.02em]"><Rise as="span" delay={idx * 0.2}>{name}</Rise></h3>
              <p className="max-w-md">{text}</p>
            </li>
          ))}
        </ol>
      </Frame>
    </section>
  );
};

export default Process;
