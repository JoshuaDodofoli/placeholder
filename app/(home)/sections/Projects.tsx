import Frame from "@/app/components/Frame";
import { projects } from "@/app/utils/data";
import ProjectBand from "../(components)/ProjectBand";

const tilts = [[3, -4], [-3, 5], [2, -3], [-4, 4]];

const Projects = () => {
  return (
    <section id="works">
      <Frame className="pb-14">
        <h2 className="display">Four blanks<br />we filled</h2>
      </Frame>
      {projects.map((project, idx) => (
        <ProjectBand key={project.slug} project={project} flipped={idx % 2 === 1} tilts={tilts[idx % tilts.length]} />
      ))}
    </section>
  );
};

export default Projects;
