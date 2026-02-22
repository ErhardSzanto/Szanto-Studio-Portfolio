export type ProjectStatus = "live" | "in-progress" | "coming-soon";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  status: ProjectStatus;
  tags: string[];
  /** Thumbnail image path in /public/images. Optional. */
  image?: string;
  /** External live link. Optional — not all projects have one. */
  liveUrl?: string;
  /** Source code repository URL. Optional. */
  repoUrl?: string;
  /** Key features of the project. */
  features: string[];
  /** Planned next steps or roadmap items. */
  nextSteps: string[];
  /** Additional screenshot paths in /public/images for the detail gallery. */
  screenshots: string[];
}
