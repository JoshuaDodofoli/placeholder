"use client";

/**
 * React Hook for DDD Services
 * Use this in components to access domain services
 */

import { useMemo } from "react";
import { getDDDServices } from "../application/bootstrap";
import { ListProjectsUseCase } from "../application/use-cases/ListProjectsUseCase";
import { GetProjectUseCase } from "../application/use-cases/GetProjectUseCase";
import type { ProjectDTO } from "../application/dto/ProjectDTO";
import type { ServiceCategory } from "../domains/project/types";

export function useDDDServices() {
  const services = useMemo(() => getDDDServices(), []);

  return {
    projectService: services.getProjectService(),
    serviceService: services.getServiceService(),
    portfolioService: services.getPortfolioService(),
  };
}

export function useProjectsUseCase() {
  const { projectService } = useDDDServices();

  return useMemo(() => new ListProjectsUseCase(projectService), [
    projectService,
  ]);
}

export function useGetProjectUseCase() {
  const { projectService } = useDDDServices();

  return useMemo(() => new GetProjectUseCase(projectService), [
    projectService,
  ]);
}

export function useProjects(
  filter?: string
): ProjectDTO[] {
  const useCase = useProjectsUseCase();
  return useMemo(() => useCase.execute(filter), [useCase, filter]);
}

export function useProject(slug: string): ProjectDTO | null {
  const useCase = useGetProjectUseCase();
  return useMemo(() => useCase.execute(slug), [useCase, slug]);
}

export function useServices() {
  const { serviceService } = useDDDServices();
  return useMemo(() => serviceService.getAllServices(), [serviceService]);
}

export function useNavigation() {
  const services = useMemo(() => getDDDServices(), []);
  const navRepository = services.getNavigationRepository();

  return useMemo(
    () => ({
      links: navRepository.getMainNavigation(),
      socials: navRepository.getSocialLinks(),
    }),
    [navRepository]
  );
}
