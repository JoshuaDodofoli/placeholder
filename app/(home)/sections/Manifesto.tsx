import Blank from "@/app/components/Blank";
import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import Image from "next/image";

const gap = "relative mx-0.5 inline-block h-[1.05em] w-[1.58em] align-[-0.12em] md:mx-1.5";

const Manifesto = () => {
  return (
    <section className="py-[5.5rem] md:py-40">
      <Frame>
        <Rise as="div" className="text-[clamp(2.375rem,5.3vw,5.75rem)] leading-[1.22] tracking-[-0.035em]">
          Every good idea starts as a <span className={gap}><Blank className="size-full" /></span>{" "}
          A sketch on a napkin. A logo that’s{" "}
          <span className="tracking-[inherit]"><s className="decoration-crimson decoration-[0.08em]">nearly right</s>.</span> A photo{" "}
          <span className={gap}><Image src="/images/Photography/img5.webp" alt="" fill sizes="150px" className="object-cover" /></span>{" "}
          with no caption. A site with one page. Most studios wait for the brief. We start with the{" "}
          <span className={gap}><Image src="/images/Logo-design/img3.webp" alt="" fill sizes="150px" className="object-cover" /></span> gap.
        </Rise>
      </Frame>
    </section>
  );
};

export default Manifesto;
