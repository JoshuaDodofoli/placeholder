import type { Source } from "./interface";
import type { WordmarkName } from "./wordmarks";

// Sizes and positions are in pixels on a 1392px wide canvas, the content width of a
// 1440px screen. The page scales them with the window. Phones use their own simple stack.
interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
  rotate?: number;
}

export type HeroItem =
  | { type: "word"; name: WordmarkName; x: number; y: number }
  | ({ type: "blank" } & Box)
  | ({ type: "photo" } & Box)
  | { type: "note"; text: string; x: number; y: number; size: number; rotate: number; className: string };

export type GalleryItem = Box & {
  phoneWidth: number; // percent of the screen's content width
} & ({ src: Source; alt: string } | { note: string; className: string });

export interface ProjectPage {
  wordClassName: string;
  words: { name: WordmarkName; small: WordmarkName }[];
  photo: { src: Source; alt: string };
  hero: HeroItem[];
  phoneNote: { text: string; className: string };
  phonePhotoClassName?: string;
  lead: string;
  blank: string;
  idea: string;
  outcome: string;
  gallery: { className: string; height: number; items: GalleryItem[] };
}

export const projectPages: Record<string, ProjectPage> = {
  "project-1": {
    wordClassName: "text-blush",
    words: [{ name: "dusk", small: "duskSmall" }, { name: "grain", small: "grainSmall" }],
    photo: { src: "/images/Photography/img2.webp", alt: "Person in a cream vest standing by a pale door" },
    hero: [
      { type: "word", name: "dusk", x: 0, y: 40 },
      { type: "word", name: "grain", x: 0, y: 346 },
      { type: "blank", x: 916, y: 16, width: 476, height: 314 },
      { type: "photo", x: 986, y: 4, width: 300, height: 375, rotate: 5 },
      { type: "note", text: "no flash", x: 536, y: 288, size: 120, rotate: -7, className: "text-white" },
    ],
    phoneNote: { text: "no flash", className: "text-white" },
    lead: "Five people, five rooms, and whatever light was left.",
    blank: "Fashion pictures often look like nobody was there. We wanted some that felt like someone just walked in.",
    idea: "One person, one plain background and very little fuss. The clothes stay odd. The faces stay calm.",
    outcome: "Five portraits, from studio blue to a bent old print, that belong in the same evening.",
    gallery: {
      className: "bg-white",
      height: 1640,
      items: [
        { src: "/images/Photography/img4.webp", alt: "Person seen from behind in a red leather jacket against deep blue", x: 0, y: 0, width: 780, height: 975, phoneWidth: 100 },
        { src: "/images/Photography/img3.webp", alt: "Person in a black top and skirt in front of white curtains", x: 876, y: 90, width: 440, height: 550, rotate: 3, phoneWidth: 70 },
        { src: "/images/Photography/img5.webp", alt: "Bent print of a person leaning over in a white vest", x: 936, y: 720, width: 456, height: 570, rotate: -3, phoneWidth: 84 },
        { src: "/images/Photography/img1.webp", alt: "Person in a black tracksuit standing side on", x: 96, y: 1030, width: 360, height: 540, rotate: -2, phoneWidth: 62 },
        { note: "the one\nthat got\naway", className: "text-crimson", x: 516, y: 1100, width: 360, height: 400, rotate: 2, phoneWidth: 75 },
      ],
    },
  },
  "project-2": {
    wordClassName: "text-blush",
    words: [{ name: "scrawl", small: "scrawlSmall" }],
    photo: { src: "/images/Illustration/img1.webp", alt: "Chalk-like faces scribbled on black" },
    hero: [
      { type: "blank", x: 396, y: 12, width: 600, height: 480 },
      { type: "photo", x: 496, y: 24, width: 400, height: 480, rotate: -4 },
      { type: "word", name: "scrawl", x: 0, y: 320 },
      { type: "note", text: "no plan", x: 66, y: 128, size: 130, rotate: -8, className: "text-white" },
      { type: "note", text: "no undo", x: 1036, y: 178, size: 130, rotate: 6, className: "text-white" },
    ],
    phoneNote: { text: "no plan", className: "text-white" },
    lead: "A pen, a table, and nobody in charge.",
    blank: "Drawings get worse the longer you plan them. So what happens if you never plan at all?",
    idea: "Start anywhere. Keep the pen moving. Stop when it looks back at you.",
    outcome: "Faces with too many teeth, a sun with a temper, and a wall with room for more.",
    gallery: {
      className: "bg-blush",
      height: 1500,
      items: [
        { src: "/images/Illustration/img6.webp", alt: "Ink drawing of a furious sun with a wide toothy mouth", x: 0, y: 60, width: 700, height: 660, rotate: -2, phoneWidth: 100 },
        { note: "draw\nhere", className: "text-cobalt", x: 776, y: 40, width: 480, height: 420, rotate: 3, phoneWidth: 70 },
        { src: "/images/Illustration/img1.webp", alt: "Chalk-like faces scribbled on black", x: 836, y: 540, width: 440, height: 700, rotate: 2, phoneWidth: 84 },
        { note: "bad day", className: "text-crimson", x: 66, y: 830, width: 320, height: 420, rotate: 2, phoneWidth: 62 },
        { note: "worse day", className: "text-ink", x: 446, y: 900, width: 330, height: 360, rotate: -3, phoneWidth: 75 },
      ],
    },
  },
  "project-3": {
    wordClassName: "text-white",
    words: [{ name: "ova", small: "ovaSmall" }, { name: "studio", small: "studioSmall" }],
    photo: { src: "/images/Logo-design/img4.webp", alt: "Black mark of a crouching figure made of curves" },
    hero: [
      { type: "blank", x: 0, y: 12, width: 492, height: 318 },
      { type: "photo", x: 56, y: 4, width: 380, height: 313, rotate: -5 },
      { type: "word", name: "ova", x: 532, y: 40 },
      { type: "word", name: "studio", x: 0, y: 346 },
      { type: "note", text: "make it wobble", x: 356, y: 278, size: 124, rotate: -5, className: "text-crimson" },
    ],
    phoneNote: { text: "make it wobble", className: "text-blush" },
    phonePhotoClassName: "top-[9%] h-[73%]",
    lead: "A logo for a studio that isn’t real yet.",
    blank: "Small studios pick quiet logos to look bigger. This one had to look like it was having more fun.",
    idea: "Cut circles and curves until they stop being shapes and start being people.",
    outcome: "One colour. No gradients. It works on a stamp and on the side of a van.",
    gallery: {
      className: "bg-cobalt",
      height: 1560,
      items: [
        { src: "/images/Logo-design/img3.webp", alt: "Dancing figures built from bold black and white shapes", x: 0, y: 64, width: 1392, height: 760, phoneWidth: 100 },
        { src: "/images/Logo-design/img1.webp", alt: "Wide black wordmark with sharp, stretched letters", x: 66, y: 930, width: 440, height: 440, rotate: -3, phoneWidth: 70 },
        { note: "van goes\nhere", className: "text-cobalt", x: 566, y: 980, width: 360, height: 480, rotate: 2, phoneWidth: 84 },
        { src: "/images/Logo-design/img4.webp", alt: "Black mark of a crouching figure made of curves", x: 976, y: 900, width: 390, height: 390, rotate: 4, phoneWidth: 62 },
      ],
    },
  },
  "project-4": {
    wordClassName: "text-white",
    words: [{ name: "terrain", small: "terrainSmall" }],
    photo: { src: "/images/Graphic-design/img3.webp", alt: "Two people in helmets and grey coats standing back to back" },
    hero: [
      { type: "word", name: "terrain", x: 0, y: 40 },
      { type: "blank", x: 446, y: 308, width: 500, height: 440 },
      { type: "photo", x: 516, y: 280, width: 360, height: 450, rotate: 4 },
      { type: "note", text: "mind the hill", x: 924, y: 428, size: 104, rotate: -7, className: "text-blush" },
    ],
    phoneNote: { text: "mind the hill", className: "text-blush" },
    lead: "Outdoor gear for people who mostly stay in.",
    blank: "Every outdoor brand shows the same mountain. We looked for a brand with no mountain at all.",
    idea: "Dress city people for bad weather, then never show the weather.",
    outcome: "Posters, covers and portraits that feel like a warning from a very stylish ranger.",
    gallery: {
      className: "bg-white",
      height: 1700,
      items: [
        { src: "/images/Graphic-design/img1.webp", alt: "Pink and plum poster of a face in a knitted hat", x: 0, y: 0, width: 640, height: 800, phoneWidth: 100 },
        { src: "/images/Graphic-design/img4.webp", alt: "Person in pink sunglasses and a pearl necklace", x: 756, y: 60, width: 440, height: 700, rotate: 3, phoneWidth: 70 },
        { src: "/images/Graphic-design/img2.webp", alt: "Grainy black and white spread with a masked figure", x: 616, y: 860, width: 776, height: 700, rotate: -2, phoneWidth: 84 },
        { src: "/images/Graphic-design/img5.webp", alt: "Small engraved label on grey card", x: 36, y: 900, width: 380, height: 380, rotate: -4, phoneWidth: 62 },
        { note: "mountain\n(sorry)", className: "text-crimson", x: 256, y: 1230, width: 300, height: 360, rotate: 3, phoneWidth: 75 },
      ],
    },
  },
  "project-5": {
    wordClassName: "text-cobalt",
    words: [{ name: "restless", small: "restlessSmall" }],
    photo: { src: { loop: "stroll" }, alt: "Animation of an empty picture frame walking along on two legs" },
    hero: [
      { type: "blank", x: 792, y: 12, width: 600, height: 420 },
      { type: "photo", x: 902, y: 0, width: 368, height: 460, rotate: 4 },
      { type: "word", name: "restless", x: 0, y: 400 },
      { type: "note", text: "sit still!", x: 96, y: 128, size: 200, rotate: -7, className: "text-crimson" },
    ],
    phoneNote: { text: "sit still!", className: "text-crimson" },
    lead: "Shapes with one bad habit each, and nobody to stop them.",
    blank: "Most things on a screen move to get your attention. We wanted some that move because they can’t help it.",
    idea: "Pick a plain shape. Give it one habit. Let it repeat until it starts to have a personality.",
    outcome: "A ball that never reaches the bottom, a frame that walked off the wall, and twelve eyes that saw you scroll.",
    gallery: {
      className: "bg-white",
      height: 1700,
      items: [
        { src: { loop: "stairs" }, alt: "Animation of a ball bouncing down stairs that never end", x: 0, y: 0, width: 720, height: 800, phoneWidth: 100 },
        { src: { loop: "stare" }, alt: "Animation of twelve eyes glancing around and blinking", x: 836, y: 70, width: 480, height: 600, rotate: 3, phoneWidth: 70 },
        { src: { loop: "stretch" }, alt: "Animation of the words please sit still, stretching and squashing", x: 676, y: 790, width: 640, height: 780, rotate: -2, phoneWidth: 84 },
        { src: { loop: "turn" }, alt: "Animation of a pattern of quarter circles turning in a wave", x: 60, y: 900, width: 440, height: 440, rotate: -3, phoneWidth: 62 },
        { note: "still\ngoing", className: "text-crimson", x: 330, y: 1270, width: 300, height: 330, rotate: 3, phoneWidth: 75 },
      ],
    },
  },
};
