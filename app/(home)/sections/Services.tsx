import Blank from "@/app/components/Blank";
import Frame from "@/app/components/Frame";
import Handwriting from "@/app/components/Handwriting";
import Rise from "@/app/components/Rise";
import Tilt from "@/app/components/Tilt";
import { services } from "@/app/utils/data";
import classNames from "classnames";
import Image from "next/image";

// One look per service, in the same order as the services in data.ts.
const looks = [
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
    image: "/images/Logo-design/img4.webp",
    flipbook: true,
    note: "again!",
    noteClassName: "left-[33%] bottom-[5%] -rotate-[6deg] text-crimson",
  },
];

// Motion design gets three sheets instead of one: the same figure tumbling across them.
const flipbook = [
  { rotate: -8, turn: "-rotate-[35deg]", className: "left-[3%] top-[6%]" },
  { rotate: 3, turn: "rotate-[35deg]", className: "left-[32%] -top-[5%]" },
  { rotate: 10, turn: "rotate-[110deg]", className: "left-[61%] top-[7%]" },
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
                    {look.flipbook ? flipbook.map(({ rotate, turn, className }, sheet) => (
                      <Tilt key={turn} rotate={rotate} delay={0.7 + idx * 0.1 + sheet * 0.15} className={classNames("absolute aspect-[4/5] w-[36%] overflow-hidden border-2 border-ink bg-white", className)}>
                        <Image src={look.image} alt="" fill sizes="10vw" className={classNames("object-contain", turn)} />
                      </Tilt>
                    )) : (
                      <Tilt rotate={look.imageRotate ?? 0} delay={0.7 + idx * 0.1} className={classNames("absolute -top-[3%] h-[106%]", look.imageClassName)}>
                        <Image src={look.image} alt="" fill sizes="(max-width: 640px) 60vw, (max-width: 1024px) 28vw, 15vw" className="object-cover" />
                      </Tilt>
                    )}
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
