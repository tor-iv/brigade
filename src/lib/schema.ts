import { z } from 'zod';

// Sub-schemas
export const SocialLinkSchema = z.object({
  platform: z.string(),
  url: z.string().url(),
});

export const ExperienceSchema = z.object({
  id: z.string().uuid(),
  company: z.string().min(1, "Company name is required"),
  role: z.string().min(1, "Role is required"),
  startDate: z.string(),
  endDate: z.string().optional(), // Empty string or null if current
  current: z.boolean().default(false),
  description: z.string(),
});

export const EducationSchema = z.object({
  id: z.string().uuid(),
  school: z.string().min(1, "School name is required"),
  program: z.string(),
  graduationDate: z.string(),
  description: z.string().optional(),
});

export const DishSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, "Dish name is required"),
  description: z.string().optional(),
  imageUrl: z.string().url("Image is required"),
  tags: z.array(z.string()), // Cuisine, Technique, etc.
});

export const ReferenceSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, "Name is required"),
  title: z.string(),
  email: z.string().email(),
  relationship: z.string(),
  status: z.enum(['pending', 'verified', 'rejected']).default('pending'),
  quote: z.string().optional(),
});

// Main Portfolio Schema
export const PortfolioSchema = z.object({
  id: z.string().uuid().optional(),
  // Basic Info
  fullName: z.string().min(1, "Full name is required"),
  title: z.string().min(1, "Professional title is required"),
  bio: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  location: z.string().optional(),
  socials: z.array(SocialLinkSchema).default([]),
  
  // Content
  experience: z.array(ExperienceSchema).default([]),
  education: z.array(EducationSchema).default([]),
  skills: z.array(z.string()).default([]),
  services: z.array(z.string()).default([]), // "Private Chef", etc.
  
  // Gallery
  dishes: z.array(DishSchema).default([]),
  
  // References
  references: z.array(ReferenceSchema).default([]),
  
  // Meta
  templateId: z.string().default('classic'),
  themeColor: z.string().default('slate'),
});

export type Portfolio = z.infer<typeof PortfolioSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Education = z.infer<typeof EducationSchema>;
export type Dish = z.infer<typeof DishSchema>;
export type Reference = z.infer<typeof ReferenceSchema>;
