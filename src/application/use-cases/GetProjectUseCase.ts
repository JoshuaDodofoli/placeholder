import { ProjectService } from "../../domains/project/services/ProjectService";
import { ProjectSlug } from "../../domains/project/value-objects/ProjectSlug";
import { ProjectDTO, ProjectDTOMapper } from "../dto/ProjectDTO";

/**
 * Get Project Use Case
 * Application service for retrieving a single project
 */
export class GetProjectUseCase {
  constructor(private readonly projectService: ProjectService) {}

  execute(slug: string): ProjectDTO | null {
    try {
      const projectSlug = ProjectSlug.create(slug);
      const project = this.projectService.getProjectBySlug(projectSlug);

      if (!project) {
        return null;
      }

      return ProjectDTOMapper.toPersistence(project);
    } catch (error) {
      return null;
    }
  }
}
