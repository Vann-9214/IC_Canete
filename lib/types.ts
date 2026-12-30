export interface SocialLink {
  platform: "github" | "linkedin" | "x" | "email" | "youtube" | "itchio" | string;
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  portraitUrl?: string;
  portraitAlt?: string;
  aboutMe?: string[];
  resumeUrl?: string;
  socials?: SocialLink[];
}

export interface ProfileData extends Profile {
  hasResumeFile: boolean;
  hasPortraitFile: boolean;
}

export interface TimelineMedia {
  src: string;
  alt: string;
  caption?: string;
}

export interface TimelineEntry {
  id: string;
  type: "work" | "school" | "career" | "certification" | "achievement";
  title: string;
  place: string;
  startDate: string;
  endDate?: string | null;
  description: string;
  order: number;
  featured?: boolean;
  media?: TimelineMedia[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  summary?: string;
  imageSrc: string;
  imageAlt: string;
  order: number;
}

export interface TechStackItem {
  name: string;
  icon?: string;
  category?: "Languages" | "Frameworks & Web" | "Game Dev" | "Hardware & Tools" | string;
}

export interface ProjectFocusArea {
  label: string;
  summary: string;
}

export interface ProjectsIntro {
  eyebrow?: string;
  headline?: string;
  explanation?: string;
  secondaryDetails?: string;
  categoryOrder?: string[];
  focusAreas?: ProjectFocusArea[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectVideo {
  src: string;
  title?: string;
  caption?: string;
  poster?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectDownload {
  label: string;
  fileUrl: string;
  fileSize?: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  isFeatured?: boolean;
  isBestInCategory?: boolean;
  order?: number;
  images?: ProjectImage[];
  videos?: ProjectVideo[];
  links?: ProjectLink[];
  downloads?: ProjectDownload[];
  fullDetails?: string;
}

export interface CategoryWithProjects {
  category: string;
  bestProject: Project;
  projects: Project[];
}

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
  website?: string;
}
