import { InMemoryProjectRepository } from "../repositories/InMemoryProjectRepository";
import { InMemoryServiceRepository } from "../repositories/InMemoryServiceRepository";
import { InMemoryNavigationRepository } from "../repositories/InMemoryNavigationRepository";
import { ProjectService } from "../../domains/project/services/ProjectService";
import { ServiceService } from "../../domains/service/services/ServiceService";
import { PortfolioService } from "../../domains/portfolio/services/PortfolioService";
import { ServiceCategory } from "../../domains/project/types";
import { ProjectDTO } from "../../application/dto/ProjectDTO";

/**
 * Data Provider / DI Container
 * Initializes all repositories and services with data
 */
export class DataProvider {
  private static instance: DataProvider;

  private projectRepository: InMemoryProjectRepository;
  private serviceRepository: InMemoryServiceRepository;
  private navigationRepository: InMemoryNavigationRepository;

  private projectService: ProjectService;
  private serviceService: ServiceService;
  private portfolioService: PortfolioService;

  private constructor(
    projectsData: ProjectDTO[],
    servicesData: ServiceCategory[],
    linksData: Array<{ name: string; path: string }>,
    socialsData: Array<{ name: string; path: string }>
  ) {
    // Initialize repositories
    this.projectRepository = new InMemoryProjectRepository(projectsData);
    this.serviceRepository = new InMemoryServiceRepository(servicesData);
    this.navigationRepository = new InMemoryNavigationRepository(
      linksData,
      socialsData
    );

    // Initialize services
    this.projectService = new ProjectService(this.projectRepository);
    this.serviceService = new ServiceService(this.serviceRepository);
    this.portfolioService = new PortfolioService(
      this.projectService,
      this.serviceService
    );
  }

  static initialize(
    projectsData: ProjectDTO[],
    servicesData: ServiceCategory[],
    linksData: Array<{ name: string; path: string }>,
    socialsData: Array<{ name: string; path: string }>
  ): DataProvider {
    if (!DataProvider.instance) {
      DataProvider.instance = new DataProvider(
        projectsData,
        servicesData,
        linksData,
        socialsData
      );
    }
    return DataProvider.instance;
  }

  static getInstance(): DataProvider {
    if (!DataProvider.instance) {
      throw new Error(
        "DataProvider not initialized. Call initialize() first."
      );
    }
    return DataProvider.instance;
  }

  // Getters
  getProjectService(): ProjectService {
    return this.projectService;
  }

  getServiceService(): ServiceService {
    return this.serviceService;
  }

  getPortfolioService(): PortfolioService {
    return this.portfolioService;
  }

  getProjectRepository(): InMemoryProjectRepository {
    return this.projectRepository;
  }

  getServiceRepository(): InMemoryServiceRepository {
    return this.serviceRepository;
  }

  getNavigationRepository(): InMemoryNavigationRepository {
    return this.navigationRepository;
  }
}
