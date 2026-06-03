import { ServiceCategory } from "../../project/types";

/**
 * ServiceOffering Entity
 * Core domain entity representing a service offering
 */
export class ServiceOffering {
  private constructor(private readonly category: ServiceCategory) {}

  static create(category: ServiceCategory): ServiceOffering {
    return new ServiceOffering(category);
  }

  getCategory(): ServiceCategory {
    return this.category;
  }

  equals(other: ServiceOffering): boolean {
    return this.category === other.getCategory();
  }

  toString(): string {
    return this.category;
  }
}
