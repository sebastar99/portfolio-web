export type Language = "es" | "en";

export type ProjectCategory =
  | "web-development"
  | "client"
  | "personal"
  | "academic";

export interface LocalizedText {
  es: string;
  en: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  type: LocalizedText;
  description: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  highlights: LocalizedText[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  image?: string;
  accent: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period?: string;
  primary: boolean;
  responsibilities: LocalizedText[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedText;
  status: LocalizedText;
  inProgress: boolean;
}

export interface CourseItem {
  id: string;
  name: LocalizedText;
  institution: string;
}
