import { Url } from "../../shared/value-objects/Url";

/**
 * ProjectImage Value Object
 * Represents an immutable project image reference
 */
export class ProjectImage {
  private constructor(private readonly url: Url) {}

  static create(imagePath: string): ProjectImage {
    // Allow both absolute and relative URLs
    try {
      const url = Url.createRelative(imagePath);
      return new ProjectImage(url);
    } catch {
      const url = Url.create(imagePath);
      return new ProjectImage(url);
    }
  }

  getUrl(): Url {
    return this.url;
  }

  getValue(): string {
    return this.url.getValue();
  }

  equals(other: ProjectImage): boolean {
    return this.url.equals(other.getUrl());
  }

  toString(): string {
    return this.url.toString();
  }
}
