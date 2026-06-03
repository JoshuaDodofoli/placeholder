import { Project } from "../entities/Project";
import { ProjectSlug } from "../value-objects/ProjectSlug";
import { ServiceCategory } from "../types";

/**
 * Project Repository Interface
 * Defines data access contract for Projects
 */
export interface IProjectRepository {
  findBySlug(slug: ProjectSlug): Project | null;
  findAll(): Project[];
  findByService(service: ServiceCategory): Project[];
  save(project: Project): void;
  delete(slug: ProjectSlug): void;
}
