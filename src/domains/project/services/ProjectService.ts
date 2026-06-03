import { Project } from "../entities/Project";
import { ProjectSlug } from "../value-objects/ProjectSlug";
import { ServiceCategory } from "../types";
import { IProjectRepository } from "./IProjectRepository";

/**
 * Project Domain Service
 * Contains business logic related to projects
 */
export class ProjectService {
  constructor(private readonly repository: IProjectRepository) {}

  getProjectBySlug(slug: ProjectSlug): Project | null {
    return this.repository.findBySlug(slug);
  }

  getAllProjects(): Project[] {
    return this.repository.findAll();
  }

  getProjectsByService(service: ServiceCategory): Project[] {
    return this.repository.findByService(service);
  }

  getProjectCount(): number {
    return this.repository.findAll().length;
  }

  getProjectCountByService(service: ServiceCategory): number {
    return this.repository.findByService(service).length;
  }
}
