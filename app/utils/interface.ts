import type { LoopName } from "../components/loops/Loop";

// A picture file, or one of the animated loops drawn in code.
export type Source = string | { loop: LoopName };

export interface Project {
  name: string;
  slug: string;
  caption: string;
  desc: string;
  service: string;
  tag: string;
  images: string[];
  home: {
    className: string;
    cover: Source;
    detail: Source;
    blank: string;
    idea: string;
    outcome: string;
  };
}

export interface Service {
  name: string;
  line: string;
  items: string[];
}
