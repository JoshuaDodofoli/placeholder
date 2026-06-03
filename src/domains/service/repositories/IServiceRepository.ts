import { ServiceOffering } from "../entities/ServiceOffering";
import { ServiceCategory } from "../../project/types";

/**
 * Service Repository Interface
 * Defines data access contract for Services
 */
export interface IServiceRepository {
  findAll(): ServiceOffering[];
  findByCategory(category: ServiceCategory): ServiceOffering | null;
  save(service: ServiceOffering): void;
}
