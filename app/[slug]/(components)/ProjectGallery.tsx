import Blank from "@/app/components/Blank";
import { Drift } from "@/app/components/Drift";
import Frame from "@/app/components/Frame";
import Handwriting from "@/app/components/Handwriting";
import Tilt from "@/app/components/Tilt";
import type { ProjectPage } from "@/app/utils/projectPages";
import classNames from "classnames";
import Image from "next/image";
import { scale } from "./scale";

// How far each picture drifts as the page scrolls, so the wall has some depth.
const drifts = [0, 14, -8, 10, 18];

const ProjectGallery = ({ gallery }: { gallery: ProjectPage["gallery"] }) => {
  return (
    <section aria-label="Pictures" className={classNames("overflow-hidden", gallery.className)}>
      <Frame>
        <div className="@container">
          {/* A loose stack on phones, a pinned-up wall from tablets up. */}
          <div className="relative flex flex-col gap-7 pb-16 pt-10 md:block md:h-(--height) md:p-0" style={{ "--height": scale(gallery.height) } as React.CSSProperties}>
            {gallery.items.map((item, idx) => {
              const box = {
                "--x": scale(item.x),
                "--y": scale(item.y),
                "--width": scale(item.width),
                "--phone-width": `${item.phoneWidth}%`,
                aspectRatio: `${item.width} / ${item.height}`,
              } as React.CSSProperties;

              return (
                <Drift
                  key={idx}
                  by={drifts[idx % drifts.length]}
                  className={classNames("relative w-(--phone-width) md:absolute md:left-(--x) md:top-(--y) md:w-(--width)", idx % 2 ? "self-end" : "self-start")}
                  style={box}
                >
                <Tilt rotate={item.rotate ?? 0} straighten className="relative size-full">
                  {"src" in item ? (
                    <Image src={item.src} alt={item.alt} fill sizes={`(max-width: 768px) ${item.phoneWidth}vw, ${Math.ceil(item.width / 13.92)}vw`} className="object-cover" />
                  ) : (
                    <Blank className="@container size-full overflow-hidden bg-white text-ink">
                      <Handwriting className={classNames("left-[12%] top-[32%] -rotate-[7deg] whitespace-pre text-[20cqw]", item.className)}>{item.note}</Handwriting>
                    </Blank>
                  )}
                </Tilt>
                </Drift>
              );
            })}
          </div>
        </div>
      </Frame>
    </section>
  );
};

export default ProjectGallery;
