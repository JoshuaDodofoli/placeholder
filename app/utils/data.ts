import { Project, Service } from "./interface";

export const links = [
  { name: "Works", path: "#works" },
  { name: "Services", path: "#services" },
  { name: "Drafts", path: "#drafts" },
  { name: "Questions", path: "#questions" },
];

// Where "Fill the blank" messages go. While this is empty the form says it isn't connected.
export const contactEmail = "";

// Leave a path empty until the real link is ready. It shows as plain text until then.
export const socials = [
  { name: "LinkedIn", path: "" },
  { name: "X", path: "" },
  { name: "Email", path: contactEmail && `mailto:${contactEmail}` },
];

export const services: Service[] = [
  {
    name: "Photography",
    line: "No pictures yet? We plan, shoot and edit them.",
    items: ["Portraits", "Editorial", "Product"],
  },
  {
    name: "Logo design",
    line: "A name with no face. We draw it one.",
    items: ["Marks", "Wordmarks", "Guidelines"],
  },
  {
    name: "Illustration",
    line: "For things a photo can’t say.",
    items: ["Characters", "Covers", "Doodles"],
  },
  {
    name: "Graphic design",
    line: "Words and pictures that need to share a page.",
    items: ["Posters", "Packaging", "Decks"],
  },
  {
    name: "Motion design",
    line: "Things that sit still too long. We get them moving.",
    items: ["Logo animation", "Titles", "Loops"],
  },
];

export const questions = [
  {
    question: "What if I only have a sketch?",
    answer: "Good. That’s our favourite place to start. A photo of it is enough.",
  },
  {
    question: "Will you finish something another studio started?",
    answer: "Yes. Send us everything, including the parts you hated.",
  },
  {
    question: "How much does it cost?",
    answer: "It depends on how big the gap is. Tell us your budget and we’ll say what fits.",
  },
  {
    question: "How long does it take?",
    answer: "We agree the dates before we start, and you see work early.",
  },
  {
    question: "What if I don’t like it?",
    answer: "You’ll see rough versions first, so there’s time to say so.",
  },
];

export const projects: Project[] = [
  {
    name: "Dusk & Grain",
    slug: "project-1",
    caption: "Film photography editorial",
    desc: "A visual exploration of golden hour light across urban and natural landscapes. Shot entirely on 35mm film, Dusk & Grain captures the quiet moments between dusk and dark — the kind of light that makes ordinary scenes feel cinematic.",
    service: "Photography",
    tag: "Concept",
    images: [
      "/images/Photography/img1.webp",
      "/images/Photography/img2.webp",
      "/images/Photography/img3.webp",
      "/images/Photography/img4.webp",
      "/images/Photography/img5.webp",
    ],
    home: {
      className: "bg-cobalt text-white",
      cover: "/images/Photography/img4.webp",
      detail: "/images/Photography/img2.webp",
      blank: "Shoot people the way late light finds them.",
      idea: "One figure, one colour, no props.",
      outcome: "Five portraits that read as one evening.",
    },
  },
  {
    name: "Scrawl",
    slug: "project-2",
    caption: "Doodle illustration series",
    desc: "Scrawl is a collection of loose, hand-drawn doodles that live somewhere between journaling and art. Each piece starts with no plan — just a pen and whatever comes out. The result is a series that feels personal, unfiltered, and oddly satisfying to look at.",
    service: "Illustration",
    tag: "Concept",
    images: [
      "/images/Illustration/img1.webp",
      "/images/Illustration/img2.webp",
      "/images/Illustration/img3.webp",
      "/images/Illustration/img4.webp",
      "/images/Illustration/img5.webp",
    ],
    home: {
      className: "bg-plum text-white",
      cover: "/images/Illustration/img1.webp",
      detail: "/images/Illustration/img6.webp",
      blank: "Draw first. Decide what it is later.",
      idea: "One pen, one sitting, no undo.",
      outcome: "A set of faces nobody planned.",
    },
  },
  {
    name: "Ova Studio",
    slug: "project-3",
    caption: "Minimal identity design",
    desc: "A brand identity for a fictional creative studio built around the idea of simplicity as a statement. The Ova mark is derived from a single continuous stroke — adaptable, memorable, and designed to work across any medium.",
    service: "Logo design",
    tag: "Concept",
    images: [
      "/images/Logo-design/img1.webp",
      "/images/Logo-design/img2.webp",
      "/images/Logo-design/img3.webp",
      "/images/Logo-design/img4.webp",
      "/images/Logo-design/img5.webp",
    ],
    home: {
      className: "bg-ink text-white",
      cover: "/images/Logo-design/img3.webp",
      detail: "/images/Logo-design/img4.webp",
      blank: "Give a small studio a mark that shouts.",
      idea: "Two shapes, cut until they start to dance.",
      outcome: "An identity that works in one colour.",
    },
  },
  {
    name: "Terrain",
    slug: "project-4",
    caption: "Outdoor lifestyle brand",
    desc: "Terrain is a graphic design concept for an outdoor lifestyle brand targeting minimalist adventurers. The visual system draws from topographic maps, raw textures, and muted earth tones to create a brand that feels grounded and intentional.",
    service: "Graphic design",
    tag: "Concept",
    images: [
      "/images/Graphic-design/img1.webp",
      "/images/Graphic-design/img2.webp",
      "/images/Graphic-design/img3.webp",
      "/images/Graphic-design/img4.webp",
      "/images/Graphic-design/img5.webp",
    ],
    home: {
      className: "bg-crimson text-white",
      cover: "/images/Graphic-design/img3.webp",
      detail: "/images/Graphic-design/img4.webp",
      blank: "Make outdoor gear look nothing like outdoor gear.",
      idea: "City people, dressed for weather that never comes.",
      outcome: "Posters, covers and a very strange lookbook.",
    },
  },
  {
    name: "Restless",
    slug: "project-5",
    caption: "Looping motion studies",
    desc: "Restless is a set of short animated loops about shapes that can’t sit still. Each one gets a single habit, such as bouncing, walking or staring, and repeats it for as long as you let it.",
    service: "Motion design",
    tag: "Concept",
    images: [],
    home: {
      className: "bg-blush text-ink",
      cover: { loop: "stroll" },
      detail: { loop: "stare" },
      blank: "Make things move without showing off.",
      idea: "Give a plain shape one bad habit.",
      outcome: "Five loops that never get tired.",
    },
  },
];
