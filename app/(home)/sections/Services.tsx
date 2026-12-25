import Blank from "@/app/components/Blank";
import Frame from "@/app/components/Frame";
import Handwriting from "@/app/components/Handwriting";
import Picture from "@/app/components/Picture";
import Rise from "@/app/components/Rise";
import Tilt from "@/app/components/Tilt";
import { services } from "@/app/utils/data";
import type { Source } from "@/app/utils/interface";
import classNames from "classnames";

interface Look {
  rotate: number;
  className: string;
  image: Source;
  imageRotate: number;
  imageClassName: string;
  note: string;
  noteClassName: string;
}

// One look per service, in the same order as the services in data.ts.
const looks: Look[] = [
  {
    rotate: -3,
    className: "bg-blush text-ink",
    image: "/images/Photography/img5.webp",
    imageRotate: 5,
    imageClassName: "left-[19%] w-[62%]",
    note: "hold still",
    noteClassName: "left-[25%] bottom-[8%] -rotate-[8deg] text-white",
  },
  {
    rotate: 2,
    className: "bg-cobalt text-white xl:mt-9",
    image: "/images/Logo-design/img4.webp",
    imageRotate: -6,
    imageClassName: "left-[15%] w-[70%]",
    note: "more leg?",
    noteClassName: "left-[19%] top-[5%] -rotate-[9deg] text-crimson",
  },
  {
    rotate: -2,
    className: "bg-crimson text-white xl:-mt-2.5",
    image: "/images/Illustration/img6.webp",
    imageRotate: 4,
    imageClassName: "left-[14%] w-[72%] bg-white [&_img]:object-contain [&_img]:object-top",
    note: "too nice",
    noteClassName: "left-[30%] -bottom-[1%] rotate-[2deg] text-cobalt",
  },
  {
    rotate: 3,
    className: "bg-plum text-white xl:mt-7",
    image: "/images/Graphic-design/img5.webp",
    imageRotate: -5,
    imageClassName: "left-[14%] w-[72%]",
    note: "bigger!",
    noteClassName: "left-[32%] bottom-[6%] -rotate-[8deg] text-crimson",
  },
  {
    rotate: -2,
    className: "bg-blush text-ink xl:-mt-1",
    image: { loop: "stairs" },
    imageRotate: 4,
    imageClassName: "left-[14%] w-[72%]",
    note: "again!",
    noteClassName: "left-[17%] bottom-[5%] -rotate-[7deg] text-white",
  },
];

const Services = () => {
  return (
    <section id="services" className="overflow-x-clip pb-20 pt-[5.5rem] md:pb-40 md:pt-36">
      <Frame>
        <Rise as="h2" className="display">Bring us the<br />missing part</Rise>
        <ul className="mt-10 flex flex-col sm:grid sm:grid-cols-2 xl:mt-14 xl:flex xl:flex-row xl:items-start">
          {services.map(({ name, line, items }, idx) => {
            const look = looks[idx % looks.length];

            return (
              <li key={name} className="relative -mt-4 hover:z-10 first:mt-0 sm:mt-0 sm:last:col-span-2 sm:last:mx-auto sm:last:w-1/2 xl:last:mx-0 xl:last:w-auto xl:-ml-8 xl:flex-1 xl:first:ml-0">
                <Tilt rotate={look.rotate} straighten lift={12} delay={idx * 0.1} className={classNames("flex min-h-[300px] flex-col justify-between gap-8 p-6 pb-9 xl:min-h-[480px] xl:pb-6", idx < services.length - 1 && "xl:pr-11", look.className)}>
                  <div>
                    <h3 className="font-display text-[clamp(1.75rem,2.7vw,2.75rem)] font-black leading-none tracking-[-0.02em] xl:text-[clamp(1.6rem,2vw,2.35rem)]">{name}</h3>
                    <p className="mt-3.5">{line}</p>
                  </div>
                  <Blank delay={0.3 + idx * 0.1} className="@container aspect-[4/3] w-full">
                    <Tilt rotate={look.imageRotate} delay={0.7 + idx * 0.1} className={classNames("absolute -top-[3%] h-[106%]", look.imageClassName)}>
                      <Picture src={look.image} alt="" sizes="(max-width: 640px) 60vw, (max-width: 1024px) 28vw, 15vw" />
                    </Tilt>
                    <Handwriting delay={1.1 + idx * 0.1} className={classNames("text-[17cqw]", look.noteClassName)}>{look.note}</Handwriting>
                  </Blank>
                  <ul>
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </Tilt>
              </li>
            );
          })}
        </ul>
      </Frame>
    </section>
  );
};

export default Services;
