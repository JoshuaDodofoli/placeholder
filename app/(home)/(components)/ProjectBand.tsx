import Blank from "@/app/components/Blank";
import { Drift, SlideUnder } from "@/app/components/Drift";
import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import RollText from "@/app/components/RollText";
import Tilt from "@/app/components/Tilt";
import { Project } from "@/app/utils/interface";
import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";

interface ProjectBandProps {
  project: Project;
  flipped: boolean;
  tilts: number[];
}

const ProjectBand = ({ project, flipped, tilts }: ProjectBandProps) => {
  const { name, slug, service, home } = project;
  const story = [
    ["The blank", home.blank],
    ["The idea", home.idea],
    ["What came out", home.outcome],
  ];

  return (
    <article className={classNames("group group/roll relative overflow-clip text-white", home.className)}>
      <SlideUnder>
      <Frame>
        <div className={classNames("relative flex flex-col gap-10 py-14 lg:justify-between lg:gap-8 lg:py-[70px] xl:min-h-[800px]", flipped ? "lg:flex-row" : "lg:flex-row-reverse")}>
          <Blank className="pointer-events-none z-20 aspect-[560/660] w-[84%] max-w-[420px] shrink-0 self-start lg:w-[40%] lg:max-w-[680px]">
            <Tilt rotate={tilts[0]} straighten delay={0.35} className={classNames("pointer-events-auto absolute left-[11%] top-[7%] h-[90%] w-[88%] lg:h-[91%] lg:w-[86%]", flipped ? "lg:left-[13.5%]" : "lg:left-[14%]")}>
              {/* Sits above the band's link so it can swing, and repeats that link for the pointer. */}
              <Link href={`/${slug}`} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
                <Image src={home.cover} alt="" fill sizes="(max-width: 1024px) 370px, 36vw" className="object-cover" />
              </Link>
            </Tilt>
          </Blank>

          <div className="lg:w-[46%]">
            <h3 className="display">
              {/* The whole band is the link. */}
              <Link href={`/${slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:after:outline-4 focus-visible:after:-outline-offset-8 focus-visible:after:outline-white"><Rise as="span">{name}</Rise></Link>
            </h3>
            <p className="mt-3">{service}, concept</p>
            <dl className="mt-6 grid gap-4 lg:mt-12 lg:gap-7">
              {story.map(([label, text]) => (
                <div key={label}>
                  <dt className="text-base text-white/80">{label}</dt>
                  <dd className="mt-1 max-w-[520px] text-[1.375rem] leading-[1.2] tracking-[-0.02em] xl:text-[1.75rem]">{text}</dd>
                </div>
              ))}
            </dl>
            <p aria-hidden="true" className="mt-8 "><span className="border-b-2"><RollText>See the project</RollText></span></p>
          </div>

          <Drift by={35} className={classNames("absolute bottom-10 hidden aspect-[210/264] w-[15%] xl:block", flipped ? "right-2" : "left-[32.5%] z-20")}>
            <Tilt rotate={tilts[1]} delay={0.55} className="size-full">
              <Image src={home.detail} alt="" fill sizes="260px" className="object-cover" />
            </Tilt>
          </Drift>
        </div>
      </Frame>
      </SlideUnder>
    </article>
  );
};

export default ProjectBand;
