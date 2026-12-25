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
    cover: string;
    detail: string;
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
