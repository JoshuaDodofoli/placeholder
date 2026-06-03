import { ProjectService } from "../../project/services/ProjectService";
import { ServiceService } from "../../service/services/ServiceService";

/**
 * Portfolio Orchestration Service
 * Coordinates multiple bounded contexts for portfolio operations
 */
export class PortfolioService {
  constructor(
    private readonly projectService: ProjectService,
    private readonly serviceService: ServiceService
  ) {}

  async getPortfolioOverview() {
    return {
      totalProjects: this.projectService.getProjectCount(),
      totalServices: this.serviceService.getServiceCount(),
      projects: this.projectService.getAllProjects(),
      services: this.serviceService.getAllServices(),
    };
  }

  async getPortfolioStats() {
    return {
      totalProjects: this.projectService.getProjectCount(),
      totalServices: this.serviceService.getServiceCount(),
    };
  }
}
