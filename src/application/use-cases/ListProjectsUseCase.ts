import { ProjectService } from "../../domains/project/services/ProjectService";
import { ProjectDTO, ProjectDTOMapper } from "../dto/ProjectDTO";

/**
 * List Projects Use Case
 * Application service for retrieving projects
 */
export class ListProjectsUseCase {
  constructor(private readonly projectService: ProjectService) {}

  execute(filter?: string): ProjectDTO[] {
    const projects = filter
      ? this.projectService.getAllProjects().filter((p) =>
          p
            .getService()
            .toLowerCase()
            .includes(filter.toLowerCase())
        )
      : this.projectService.getAllProjects();

    return projects.map((p) => ProjectDTOMapper.toPersistence(p));
  }
}
