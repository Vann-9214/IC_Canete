import { z } from "zod";

export const socialLinkSchema = z.object({
  platform: z.string(),
  label: z.string(),
  url: z.string(),
});

export const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  handle: z.string().min(1, "Handle is required"),
  role: z.string().min(1, "Role is required"),
  tagline: z.string().min(1, "Tagline is required"),
  portraitUrl: z.string().optional(),
  portraitAlt: z.string().optional(),
  aboutMe: z.array(z.string()).default([]),
  resumeUrl: z.string().optional(),
  socials: z.array(socialLinkSchema).default([]),
});

export const timelineMediaSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  caption: z.string().optional(),
});

export const timelineEntrySchema = z.object({
  id: z.string().min(1, "ID is required"),
  type: z.enum(["work", "school", "career", "certification", "achievement"]),
  title: z.string().min(1, "Title is required"),
  place: z.string().min(1, "Place is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z
    .string()
    .nullable()
    .optional()
    .transform((val) => (val === "" || val === undefined ? null : val)),
  description: z.string().default(""),
  order: z.number().default(999),
  featured: z.boolean().optional(),
  media: z.array(timelineMediaSchema).optional(),
});

export const certificateSchema = z.object({
  id: z.string().min(1, "ID is required"),
  title: z.string().min(1, "Title is required"),
  issuer: z.string().min(1, "Issuer is required"),
  date: z.string().min(1, "Date is required"),
  category: z.string().min(1, "Category is required"),
  summary: z.string().optional(),
  imageSrc: z.string().min(1, "Image source is required"),
  imageAlt: z.string().min(1, "Image alt text is required"),
  order: z.number().default(999),
});

export const techStackItemSchema = z.object({
  name: z.string().min(1, "Name is required"),
  icon: z.string().optional(),
  category: z.string().optional(),
});

export const projectFocusAreaSchema = z.object({
  label: z.string().min(1),
  summary: z.string().min(1),
});

export const projectsIntroSchema = z.object({
  eyebrow: z.string().optional(),
  headline: z.string().default("All Projects"),
  explanation: z.string().default(""),
  secondaryDetails: z.string().optional(),
  categoryOrder: z.array(z.string()).default([]),
  focusAreas: z.array(projectFocusAreaSchema).optional(),
});

export const projectImageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
});

export const projectVideoSchema = z.object({
  src: z.string().min(1),
  title: z.string().optional(),
  caption: z.string().optional(),
  poster: z.string().optional(),
});

export const projectLinkSchema = z.object({
  label: z.string(),
  url: z.string(),
});

export const projectDownloadSchema = z.object({
  label: z.string(),
  fileUrl: z.string(),
  fileSize: z.string().optional(),
});

export const projectFrontmatterSchema = z.object({
  title: z.string().min(1, "Title is required"),
  shortDescription: z.string().min(1, "Short description is required"),
  category: z.string().min(1, "Category is required"),
  isFeatured: z.boolean().default(false),
  isBestInCategory: z.boolean().default(false),
  order: z.number().default(999),
  images: z.array(projectImageSchema).default([]),
  videos: z.array(projectVideoSchema).default([]),
  links: z.array(projectLinkSchema).default([]),
  downloads: z.array(projectDownloadSchema).default([]),
});
