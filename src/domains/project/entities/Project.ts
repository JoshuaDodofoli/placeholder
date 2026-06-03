import { ProjectSlug } from "../value-objects/ProjectSlug";
import { ProjectTag } from "../value-objects/ProjectTag";
import { ProjectImage } from "../value-objects/ProjectImage";
import { ServiceCategory } from "../types";

/**
 * Project Entity
 * Core domain entity representing a portfolio project
 */
export class Project {
  private constructor(
    private readonly slug: ProjectSlug,
    private readonly name: string,
    private readonly caption: string,
    private readonly description: string,
    private readonly service: ServiceCategory,
    private readonly tag: ProjectTag,
    private readonly images: ProjectImage[]
  ) {}

  static create(
    slug: ProjectSlug,
    name: string,
    caption: string,
    description: string,
    service: ServiceCategory,
    tag: ProjectTag,
    images: ProjectImage[]
  ): Project {
    if (!name || name.trim().length === 0) {
      throw new Error("Project name is required");
    }

    if (!caption || caption.trim().length === 0) {
      throw new Error("Project caption is required");
    }

    if (!description || description.trim().length === 0) {
      throw new Error("Project description is required");
    }

    if (images.length === 0) {
      throw new Error("Project must have at least one image");
    }

    return new Project(slug, name, caption, description, service, tag, images);
  }

  // Getters
  getSlug(): ProjectSlug {
    return this.slug;
  }

  getName(): string {
    return this.name;
  }

  getCaption(): string {
    return this.caption;
  }

  getDescription(): string {
    return this.description;
  }

  getService(): ServiceCategory {
    return this.service;
  }

  getTag(): ProjectTag {
    return this.tag;
  }

  getImages(): ProjectImage[] {
    return [...this.images];
  }

  getMainImage(): ProjectImage {
    return this.images[0];
  }

  // Business Logic
  hasImages(): boolean {
    return this.images.length > 0;
  }

  getImageCount(): number {
    return this.images.length;
  }

  matchesService(service: ServiceCategory): boolean {
    return this.service === service;
  }

  matchesTag(tag: ProjectTag): boolean {
    return this.tag.equals(tag);
  }

  // Equality
  equals(other: Project): boolean {
    return this.slug.equals(other.getSlug());
  }
}
