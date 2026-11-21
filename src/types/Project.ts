export type ProjectMedia =
  | { kind: "video"; src: string; poster: string }
  | { kind: "image"; src: string; width: number; height: number };

export interface Project {
  id: string;
  number: string;
  /** Key under `projects.items` in messages. */
  key: string;
  media: ProjectMedia;
  technologies: string[];
  site?: string;
}
