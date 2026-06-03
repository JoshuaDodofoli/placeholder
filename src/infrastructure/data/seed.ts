/**
 * Seed Data
 * Original data formatted for the DDD infrastructure layer
 */

import { ProjectDTO } from "../../application/dto/ProjectDTO";
import { ServiceCategory } from "../../domains/project/types";

export const seedProjects: ProjectDTO[] = [
  {
    name: "Dusk & Grain",
    slug: "project-1",
    caption: "Film photography editorial",
    description:
      "A visual exploration of golden hour light across urban and natural landscapes. Shot entirely on 35mm film, Dusk & Grain captures the quiet moments between dusk and dark — the kind of light that makes ordinary scenes feel cinematic.",
    service: ServiceCategory.PHOTOGRAPHY,
    tag: "Concept",
    images: [
      "/images/Photography/img1.webp",
      "/images/Photography/img2.webp",
      "/images/Photography/img3.webp",
      "/images/Photography/img4.webp",
      "/images/Photography/img5.webp",
    ],
  },
  {
    name: "Scrawl",
    slug: "project-2",
    caption: "Doodle illustration series",
    description:
      "Scrawl is a collection of loose, hand-drawn doodles that live somewhere between journaling and art. Each piece starts with no plan — just a pen and whatever comes out. The result is a series that feels personal, unfiltered, and oddly satisfying to look at.",
    service: ServiceCategory.ILLUSTRATION,
    tag: "Concept",
    images: [
      "/images/Illustration/img1.webp",
      "/images/Illustration/img2.webp",
      "/images/Illustration/img3.webp",
      "/images/Illustration/img4.webp",
      "/images/Illustration/img5.webp",
    ],
  },
  {
    name: "Ova Studio",
    slug: "project-3",
    caption: "Minimal identity design",
    description:
      "A brand identity for a fictional creative studio built around the idea of simplicity as a statement. The Ova mark is derived from a single continuous stroke — adaptable, memorable, and designed to work across any medium.",
    service: ServiceCategory.LOGO_DESIGN,
    tag: "Concept",
    images: [
      "/images/Logo-design/img1.webp",
      "/images/Logo-design/img2.webp",
      "/images/Logo-design/img3.webp",
      "/images/Logo-design/img4.webp",
      "/images/Logo-design/img5.webp",
    ],
  },
  {
    name: "Terrain",
    slug: "project-4",
    caption: "Outdoor lifestyle brand",
    description:
      "Terrain is a graphic design concept for an outdoor lifestyle brand targeting minimalist adventurers. The visual system draws from topographic maps, raw textures, and muted earth tones to create a brand that feels grounded and intentional.",
    service: ServiceCategory.GRAPHIC_DESIGN,
    tag: "Concept",
    images: [
      "/images/Graphic-design/img1.webp",
      "/images/Graphic-design/img2.webp",
      "/images/Graphic-design/img3.webp",
      "/images/Graphic-design/img4.webp",
      "/images/Graphic-design/img5.webp",
    ],
  },
];

export const seedServices: ServiceCategory[] = [
  ServiceCategory.PHOTOGRAPHY,
  ServiceCategory.LOGO_DESIGN,
  ServiceCategory.ILLUSTRATION,
  ServiceCategory.GRAPHIC_DESIGN,
];

export const seedLinks = [
  {
    name: "Home",
    path: "#home",
  },
  {
    name: "Works",
    path: "#works",
  },
  {
    name: "About",
    path: "#about",
  },
  {
    name: "Services",
    path: "#services",
  },
];

export const seedSocials = [
  {
    name: "LinkedIn",
    path: "#",
  },
  {
    name: "X",
    path: "#",
  },
];
