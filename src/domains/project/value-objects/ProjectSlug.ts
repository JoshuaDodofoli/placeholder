/**
 * ProjectSlug Value Object
 * Represents a unique, immutable project identifier
 */
export class ProjectSlug {
  private constructor(private readonly value: string) {}

  static create(value: string): ProjectSlug {
    if (!value || typeof value !== "string") {
      throw new Error("Project slug must be a non-empty string");
    }

    const trimmed = value.trim();
    const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

    if (!slugPattern.test(trimmed)) {
      throw new Error(
        `Invalid slug format: "${trimmed}". Must be lowercase alphanumeric with hyphens`
      );
    }

    return new ProjectSlug(trimmed);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: ProjectSlug): boolean {
    return this.value === other.getValue();
  }

  toString(): string {
    return this.value;
  }
}
