/**
 * ProjectTag Value Object
 * Represents an immutable project tag
 */
export class ProjectTag {
  private constructor(private readonly value: string) {}

  static create(value: string): ProjectTag {
    if (!value || typeof value !== "string") {
      throw new Error("Project tag must be a non-empty string");
    }

    const trimmed = value.trim();

    if (trimmed.length === 0) {
      throw new Error("Project tag cannot be empty");
    }

    return new ProjectTag(trimmed);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: ProjectTag): boolean {
    return this.value === other.getValue();
  }

  toString(): string {
    return this.value;
  }
}
