import { ServiceOffering } from "../entities/ServiceOffering";
import { ServiceCategory } from "../../project/types";
import { IServiceRepository } from "../repositories/IServiceRepository";

/**
 * Service Domain Service
 * Contains business logic related to services
 */
export class ServiceService {
  constructor(private readonly repository: IServiceRepository) {}

  getAllServices(): ServiceOffering[] {
    return this.repository.findAll();
  }

  getServiceByCategory(category: ServiceCategory): ServiceOffering | null {
    return this.repository.findByCategory(category);
  }

  getServiceCount(): number {
    return this.repository.findAll().length;
  }
}
