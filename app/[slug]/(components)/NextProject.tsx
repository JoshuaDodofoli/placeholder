import Frame from "@/app/components/Frame";
import Wordmark from "@/app/components/Wordmark";
import type { Project } from "@/app/utils/interface";
import type { ProjectPage } from "@/app/utils/projectPages";
import { wordmarks } from "@/app/utils/wordmarks";
import classNames from "classnames";
import Link from "next/link";
import { scale } from "./scale";

interface NextProjectProps {
  project: Project;
  page: ProjectPage;
}

const NextProject = ({ project, page }: NextProjectProps) => {
  return (
    <Link href={`/${project.slug}`} className={classNames("group block text-white focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white", project.home.className)}>
      <Frame className="pb-10 pt-8 md:pb-16 md:pt-14">
        <p className="text-2xl tracking-[-0.02em] underline-offset-4 group-hover:underline lg:text-[2rem]">
          Next blank<span className="sr-only">: {project.name}</span>
        </p>
        <div className={classNames("@container mt-7 md:mt-10", page.wordClassName)}>
          {page.words.map(({ name, small }, idx) => (
            <div key={name} className={classNames("transition-transform duration-500 ease-out motion-safe:group-hover:translate-x-[1cqw]", idx > 0 && "mt-3 md:mt-4")}>
              <Wordmark name={small} className="w-full overflow-visible md:hidden" />
              <div className="hidden md:block" style={{ width: scale(wordmarks[name].width) }}>
                <Wordmark name={name} className="w-full overflow-visible" />
              </div>
            </div>
          ))}
        </div>
      </Frame>
    </Link>
  );
};

export default NextProject;
