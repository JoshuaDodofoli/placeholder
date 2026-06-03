import { Url } from "../../shared/value-objects/Url";

/**
 * NavigationLink Entity
 * Represents a navigation link in the application
 */
export class NavigationLink {
  private constructor(
    private readonly name: string,
    private readonly path: string
  ) {}

  static create(name: string, path: string): NavigationLink {
    if (!name || name.trim().length === 0) {
      throw new Error("Navigation link name is required");
    }

    if (!path || path.trim().length === 0) {
      throw new Error("Navigation link path is required");
    }

    return new NavigationLink(name.trim(), path.trim());
  }

  getName(): string {
    return this.name;
  }

  getPath(): string {
    return this.path;
  }

  equals(other: NavigationLink): boolean {
    return this.name === other.getName() && this.path === other.getPath();
  }

  toObject() {
    return { name: this.name, path: this.path };
  }
}
