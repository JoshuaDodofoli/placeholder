import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "../utils/data";
import { projectPages } from "../utils/projectPages";
import NextProject from "./(components)/NextProject";
import ProjectGallery from "./(components)/ProjectGallery";
import ProjectHero from "./(components)/ProjectHero";
import ProjectStory from "./(components)/ProjectStory";

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return {
    title: `${project.name} | Placeholder`,
    description: projectPages[slug].lead,
  };
};

const ProjectPage = async ({ params }: PageProps) => {

  const { slug } = await params;

  const project = getProject(slug);

  if (!project) notFound();

  const page = projectPages[slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <ProjectHero project={project} page={page} />
      <main>
        <ProjectStory page={page} />
        <ProjectGallery gallery={page.gallery} />
        <NextProject project={next} page={projectPages[next.slug]} />
      </main>
    </>
  )
}

export default ProjectPage
