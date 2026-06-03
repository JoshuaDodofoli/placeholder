/**
 * Project Domain Types
 */

export enum ServiceCategory {
  PHOTOGRAPHY = "Photography",
  LOGO_DESIGN = "Logo design",
  ILLUSTRATION = "Illustration",
  GRAPHIC_DESIGN = "Graphic design",
}

export function isValidServiceCategory(value: string): value is ServiceCategory {
  return Object.values(ServiceCategory).includes(value as ServiceCategory);
}
