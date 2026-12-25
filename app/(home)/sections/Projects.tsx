import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import { projects } from "@/app/utils/data";
import ProjectBand from "../(components)/ProjectBand";

const tilts = [[3, -4], [-3, 5], [2, -3], [-4, 4], [4, -5]];

const Projects = () => {
  return (
    <section id="works">
      <Frame className="pb-14">
        <Rise as="h2" className="display">Five blanks<br />we filled</Rise>
      </Frame>
      {projects.map((project, idx) => (
        <ProjectBand key={project.slug} project={project} flipped={idx % 2 === 1} tilts={tilts[idx % tilts.length]} />
      ))}
    </section>
  );
};

export default Projects;
