import { NavigationLink } from "../entities/NavigationLink";

/**
 * Navigation Repository Interface
 * Defines data access contract for Navigation
 */
export interface INavigationRepository {
  getMainNavigation(): NavigationLink[];
  getSocialLinks(): NavigationLink[];
}
