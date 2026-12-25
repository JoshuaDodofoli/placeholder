import Blank from "@/app/components/Blank";
import { SlideUnder } from "@/app/components/Drift";
import Frame from "@/app/components/Frame";
import Handwriting from "@/app/components/Handwriting";
import Navbar from "@/app/components/navbar/Navbar";
import Picture from "@/app/components/Picture";
import StillButton from "@/app/components/loops/StillButton";
import Tilt from "@/app/components/Tilt";
import Wordmark from "@/app/components/Wordmark";
import type { Project } from "@/app/utils/interface";
import type { HeroItem, ProjectPage } from "@/app/utils/projectPages";
import { wordmarks } from "@/app/utils/wordmarks";
import classNames from "classnames";
import { scale } from "./scale";

interface ProjectHeroProps {
  project: Project;
  page: ProjectPage;
}

const ProjectHero = ({ project, page }: ProjectHeroProps) => {
  const [firstWord, secondWord] = page.words;
  const photo = <Picture src={page.photo.src} alt={page.photo.alt} preload sizes="(max-width: 768px) 62vw, 30vw" />;

  const renderItem = (item: HeroItem, idx: number) => {
    const position = { left: scale(item.x), top: scale(item.y) };

    switch (item.type) {
      case "word":
        return (
          <div key={idx} className={classNames("absolute", page.wordClassName)} style={{ ...position, width: scale(wordmarks[item.name].width) }}>
            <Wordmark name={item.name} delay={item.name === firstWord.name ? 0 : 0.25} className="w-full overflow-visible" />
          </div>
        );
      case "blank":
        return (
          <div key={idx} className="absolute" style={{ ...position, width: scale(item.width), height: scale(item.height) }}>
            <Blank className="size-full" />
          </div>
        );
      case "photo":
        return (
          <Tilt key={idx} rotate={item.rotate ?? 0} delay={0.7} className="absolute" style={{ ...position, width: scale(item.width), height: scale(item.height) }}>
            {photo}
          </Tilt>
        );
      case "note":
        return (
          <div key={idx} className="absolute" style={{ ...position, fontSize: scale(item.size), rotate: `${item.rotate}deg` }}>
            <Handwriting delay={1.1} className={item.className} inline>{item.text}</Handwriting>
          </div>
        );
    }
  };

  return (
    <header className={project.home.className}>
      <SlideUnder>
      <Frame>
        <Navbar />
        <h1 className="sr-only">{project.name}</h1>

        <div className="@container hidden md:block">
          <div className="relative" style={{ height: scale(755) }}>{page.hero.map(renderItem)}</div>
        </div>

        <div className="@container md:hidden">
          <Wordmark name={firstWord.small} className={classNames("mt-1 w-full overflow-visible", page.wordClassName)} />
          <Blank className="my-3.5 aspect-[358/300]">
            <Tilt rotate={5} delay={0.7} className={classNames("absolute left-[21.8%] w-[61.5%]", page.phonePhotoClassName ?? "-top-[2%] h-[96.7%]")}>{photo}</Tilt>
          </Blank>
          {secondWord && <Wordmark name={secondWord.small} delay={0.25} className={classNames("w-full overflow-visible", page.wordClassName)} />}
          <div className={classNames("relative h-32 -rotate-[6deg] text-[17.5cqw]", secondWord ? "mt-1" : "mt-10")}>
            <Handwriting delay={1.1} className={classNames("left-[3%] top-0", page.phoneNote.className)}>{page.phoneNote.text}</Handwriting>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 pb-5 text-2xl leading-[1.15] md:flex-row md:pb-7 lg:text-[2rem] lg:leading-[1.15]">
          <p className="tracking-[-0.02em]">{project.service}</p>
          {typeof page.photo.src !== "string" && <StillButton />}
          <p className="tracking-[-0.02em]">Concept project</p>
        </div>
      </Frame>
      </SlideUnder>
    </header>
  );
};

export default ProjectHero;
