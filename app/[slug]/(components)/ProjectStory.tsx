import Frame from "@/app/components/Frame";
import type { ProjectPage } from "@/app/utils/projectPages";

const ProjectStory = ({ page }: { page: ProjectPage }) => {
  const parts = [
    ["The blank", page.blank],
    ["The idea", page.idea],
    ["What came out", page.outcome],
  ];

  return (
    <section className="py-20 md:py-[8.75rem]">
      <Frame>
        <p className="max-w-[16.5em] text-[clamp(2.375rem,5.3vw,5.75rem)] leading-[1.1] tracking-[-0.035em]">{page.lead}</p>
        <div className="mt-10 grid gap-10 md:mt-[4.5rem] md:grid-cols-3 md:gap-4">
          {parts.map(([title, text]) => (
            <div key={title}>
              <h2 className="font-display text-[1.625rem] font-black leading-none tracking-[-0.02em] lg:text-[2rem]">{title}</h2>
              <p className="mt-2.5 max-w-[420px] text-xl leading-[1.35] tracking-[-0.01em] md:mt-4 lg:text-2xl lg:leading-[1.35]">{text}</p>
            </div>
          ))}
        </div>
      </Frame>
    </section>
  );
};

export default ProjectStory;
