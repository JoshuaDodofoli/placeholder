import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import Tilt from "@/app/components/Tilt";
import { services } from "@/app/utils/data";
import classNames from "classnames";

const looks = [
  { rotate: -3, className: "bg-blush text-ink" },
  { rotate: 2, className: "bg-cobalt text-white lg:mt-9" },
  { rotate: -2, className: "bg-crimson text-white lg:-mt-2.5" },
  { rotate: 3, className: "bg-plum text-white lg:mt-7" },
];

const Services = () => {
  return (
    <section id="services" className="overflow-x-clip pb-20 pt-[5.5rem] md:pb-40 md:pt-36">
      <Frame>
        <Rise as="h2" className="display">Bring us the<br />missing part</Rise>
        <ul className="mt-10 flex flex-col sm:grid sm:grid-cols-2 lg:mt-14 lg:flex lg:flex-row lg:items-start">
          {services.map(({ name, line, items }, idx) => {
            const look = looks[idx % looks.length];

            return (
              <li key={name} className="relative -mt-4 hover:z-10 first:mt-0 sm:mt-0 lg:-ml-8 lg:flex-1 lg:first:ml-0">
                <Tilt rotate={look.rotate} straighten lift={12} delay={idx * 0.1} className={classNames("flex min-h-[300px] flex-col justify-between gap-10 p-6 pb-9 lg:min-h-[480px] lg:pb-6", look.className)}>
                  <div>
                    <h3 className="font-display text-[clamp(1.75rem,2.7vw,2.75rem)] font-black leading-none tracking-[-0.02em]">{name}</h3>
                    <p className="mt-3.5 lg:pr-8">{line}</p>
                  </div>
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
