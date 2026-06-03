import { NavigationLink } from "../../domains/navigation/entities/NavigationLink";
import { INavigationRepository } from "../../domains/navigation/repositories/INavigationRepository";

/**
 * In-Memory Navigation Repository Implementation
 */
export class InMemoryNavigationRepository implements INavigationRepository {
  private mainNavigation: NavigationLink[] = [];
  private socialLinks: NavigationLink[] = [];

  constructor(
    mainNavData: Array<{ name: string; path: string }>,
    socialData: Array<{ name: string; path: string }>
  ) {
    this.mainNavigation = mainNavData.map((nav) =>
      NavigationLink.create(nav.name, nav.path)
    );
    this.socialLinks = socialData.map((social) =>
      NavigationLink.create(social.name, social.path)
    );
  }

  getMainNavigation(): NavigationLink[] {
    return [...this.mainNavigation];
  }

  getSocialLinks(): NavigationLink[] {
    return [...this.socialLinks];
  }
}
