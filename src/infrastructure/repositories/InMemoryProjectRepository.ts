import { Project } from "../../domains/project/entities/Project";
import { ProjectSlug } from "../../domains/project/value-objects/ProjectSlug";
import { ProjectTag } from "../../domains/project/value-objects/ProjectTag";
import { ProjectImage } from "../../domains/project/value-objects/ProjectImage";
import { ServiceCategory, isValidServiceCategory } from "../../domains/project/types";
import { IProjectRepository } from "../../domains/project/repositories/IProjectRepository";
import { ProjectDTO } from "../../application/dto/ProjectDTO";

/**
 * In-Memory Project Repository Implementation
 * Converts raw data from persistence layer to domain entities
 */
export class InMemoryProjectRepository implements IProjectRepository {
  private projects: Project[] = [];

  constructor(rawProjectData: ProjectDTO[]) {
    this.projects = rawProjectData
      .map((raw) => {
        try {
          if (!isValidServiceCategory(raw.service)) {
            console.warn(`Invalid service category: ${raw.service}`);
            return null;
          }

          return Project.create(
            ProjectSlug.create(raw.slug),
            raw.name,
            raw.caption,
            raw.description,
            raw.service as ServiceCategory,
            ProjectTag.create(raw.tag),
            raw.images.map((img) => ProjectImage.create(img))
          );
        } catch (error) {
          console.error(`Error creating project from raw data:`, error);
          return null;
        }
      })
      .filter((project): project is Project => project !== null);
  }

  findBySlug(slug: ProjectSlug): Project | null {
    return (
      this.projects.find((project) => project.getSlug().equals(slug)) || null
    );
  }

  findAll(): Project[] {
    return [...this.projects];
  }

  findByService(service: ServiceCategory): Project[] {
    return this.projects.filter((project) => project.matchesService(service));
  }

  save(project: Project): void {
    const existing = this.projects.findIndex((p) =>
      p.getSlug().equals(project.getSlug())
    );

    if (existing >= 0) {
      this.projects[existing] = project;
    } else {
      this.projects.push(project);
    }
  }

  delete(slug: ProjectSlug): void {
    this.projects = this.projects.filter(
      (project) => !project.getSlug().equals(slug)
    );
  }
}
