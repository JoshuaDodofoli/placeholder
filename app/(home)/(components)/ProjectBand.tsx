import Blank from "@/app/components/Blank";
import Frame from "@/app/components/Frame";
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
    <article className={classNames("group relative overflow-hidden text-white", home.className)}>
      <Frame>
        <div className={classNames("relative flex flex-col gap-10 py-14 lg:justify-between lg:gap-8 lg:py-[70px] xl:min-h-[800px]", flipped ? "lg:flex-row" : "lg:flex-row-reverse")}>
          <Blank className="aspect-[560/660] w-[84%] max-w-[420px] shrink-0 self-start lg:w-[40%] lg:max-w-[680px]">
            <Tilt rotate={tilts[0]} whileHover={{ rotate: 0 }} className={classNames("absolute left-[11%] top-[7%] h-[90%] w-[88%] lg:h-[91%] lg:w-[86%]", flipped ? "lg:left-[13.5%]" : "lg:left-[14%]")}>
              <Image src={home.cover} alt="" fill sizes="(max-width: 1024px) 370px, 36vw" className="object-cover" />
            </Tilt>
          </Blank>

          <div className="lg:w-[46%]">
            <h3 className="display">
              {/* The whole band is the link. */}
              <Link href={`/${slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:after:outline-4 focus-visible:after:-outline-offset-8 focus-visible:after:outline-white">{name}</Link>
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
            <p aria-hidden="true" className="mt-8 underline underline-offset-4 group-hover:no-underline">See the project</p>
          </div>

          <Tilt rotate={tilts[1]} className={classNames("absolute bottom-10 hidden aspect-[210/264] w-[15%] xl:block", flipped ? "right-2" : "left-[32.5%]")}>
            <Image src={home.detail} alt="" fill sizes="260px" className="object-cover" />
          </Tilt>
        </div>
      </Frame>
    </article>
  );
};

export default ProjectBand;
