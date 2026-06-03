import { Project } from "../../domains/project/entities/Project";
import { ServiceCategory } from "../../domains/project/types";

/**
 * Project DTO
 * Data Transfer Object for Project (serializable format)
 */
export interface ProjectDTO {
  name: string;
  slug: string;
  caption: string;
  description: string;
  service: ServiceCategory;
  tag: string;
  images: string[];
}

export class ProjectDTOMapper {
  static toPersistence(project: Project): ProjectDTO {
    return {
      name: project.getName(),
      slug: project.getSlug().getValue(),
      caption: project.getCaption(),
      description: project.getDescription(),
      service: project.getService(),
      tag: project.getTag().getValue(),
      images: project.getImages().map((img) => img.getValue()),
    };
  }

  static toDomain(raw: ProjectDTO): Project {
    const { ProjectSlug } = require("../../domains/project/value-objects/ProjectSlug");
    const { ProjectTag } = require("../../domains/project/value-objects/ProjectTag");
    const { ProjectImage } = require("../../domains/project/value-objects/ProjectImage");

    return Project.create(
      ProjectSlug.create(raw.slug),
      raw.name,
      raw.caption,
      raw.description,
      raw.service,
      ProjectTag.create(raw.tag),
      raw.images.map((img: string) => ProjectImage.create(img))
    );
  }
}
