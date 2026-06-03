/**
 * Url Value Object
 * Represents an immutable URL with validation
 */
export class Url {
  private constructor(private readonly value: string) {}

  static create(value: string): Url {
    if (!value || typeof value !== "string") {
      throw new Error("URL must be a non-empty string");
    }

    // Basic URL validation
    try {
      new URL(value, "http://localhost");
    } catch {
      throw new Error(`Invalid URL format: ${value}`);
    }

    return new Url(value);
  }

  static createRelative(value: string): Url {
    if (!value || typeof value !== "string") {
      throw new Error("URL must be a non-empty string");
    }

    if (!value.startsWith("/")) {
      throw new Error("Relative URL must start with /");
    }

    return new Url(value);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: Url): boolean {
    return this.value === other.getValue();
  }

  toString(): string {
    return this.value;
  }
}
