export type StudyModuleStatus = "Completed" | "In Progress" | "Upcoming";

export interface StudyModule {
  order: number;
  code: string;
  slug: string;
  title: string;
  status: StudyModuleStatus;
  summary: string;
  keyTopics: string[];
  /** What I learned from this module (displayed on detail page). */
  whatILearned: string;
  /** Key concepts covered in depth. */
  keyConcepts: string[];
  /** Practical skills or takeaways gained. */
  practicalTakeaways: string[];
  /** Tools & technologies used. */
  toolsAndTechnologies: string[];
  /** References, resources, or links. */
  referencesAndResources: string[];
  /** Free-text notes or reflections. */
  notes: string;
}

/** Convenience aliases used across the app. */
export type Module = StudyModule;
export type ModuleStatus = StudyModuleStatus;
