import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "../utils/data";
import SlugClient from "./(components)/SlugClient";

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
    description: project.desc,
  };
};

const page = async ({ params }: PageProps) => {

  const { slug } = await params;

  const project = getProject(slug);

  if (!project) notFound();

  return (
      <SlugClient key={project.slug} project={project} />
  )
}

export default page
