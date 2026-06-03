/**
 * Project Domain Public API
 */

export { Project } from "./entities/Project";
export { ProjectSlug } from "./value-objects/ProjectSlug";
export { ProjectTag } from "./value-objects/ProjectTag";
export { ProjectImage } from "./value-objects/ProjectImage";
export { ProjectService } from "./services/ProjectService";
export type { IProjectRepository } from "./repositories/IProjectRepository";
export { ServiceCategory, isValidServiceCategory } from "./types";
