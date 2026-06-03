/**
 * DDD Service Initialization
 * Bootstrap and initialize all domain services
 */

import { DataProvider } from "../../infrastructure/services/DataProvider";
import { seedProjects, seedServices, seedLinks, seedSocials } from "../../infrastructure/data/seed";

let initialized = false;

export function initializeDDDServices() {
  if (initialized) {
    return DataProvider.getInstance();
  }

  DataProvider.initialize(seedProjects, seedServices, seedLinks, seedSocials);
  initialized = true;

  return DataProvider.getInstance();
}

export function getDDDServices() {
  if (!initialized) {
    initializeDDDServices();
  }
  return DataProvider.getInstance();
}
