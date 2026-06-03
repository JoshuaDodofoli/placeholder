import { ServiceOffering } from "../../domains/service/entities/ServiceOffering";
import { ServiceCategory } from "../../domains/project/types";
import { IServiceRepository } from "../../domains/service/repositories/IServiceRepository";

/**
 * In-Memory Service Repository Implementation
 */
export class InMemoryServiceRepository implements IServiceRepository {
  private services: ServiceOffering[] = [];

  constructor(serviceCategories: ServiceCategory[]) {
    this.services = serviceCategories.map((category) =>
      ServiceOffering.create(category)
    );
  }

  findAll(): ServiceOffering[] {
    return [...this.services];
  }

  findByCategory(category: ServiceCategory): ServiceOffering | null {
    return (
      this.services.find((service) =>
        service.equals(ServiceOffering.create(category))
      ) || null
    );
  }

  save(service: ServiceOffering): void {
    const existing = this.services.findIndex((s) => s.equals(service));
    if (existing >= 0) {
      this.services[existing] = service;
    } else {
      this.services.push(service);
    }
  }
}
