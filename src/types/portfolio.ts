export type ProjectCategory =
  | 'data-science'
  | 'business-intelligence'
  | 'geospatial'
  | 'ai-architecture';

export type ArticlePlatform = 'Medium' | 'LinkedIn' | 'Policy Brief';

export type ExperienceSection = 'professional' | 'research';

export interface ProfileSettings {
  ownerUid?: string;
  fullName: string;
  headline: string;
  tagline: string;
  aboutMe: string;
  availabilityText: string;
  location: string;
  publicEmail: string;
  publicPhone: string;
  cvUrl: string;
}

export interface ProjectItem {
  id: string;
  ownerUid?: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  techStack: string[];
  imageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  sortOrder: number;
}

export interface ArticleItem {
  id: string;
  ownerUid?: string;
  title: string;
  summary: string;
  platform: ArticlePlatform;
  category: string;
  publishedLabel: string;
  url: string;
  imageUrl?: string;
  featured?: boolean;
  sortOrder: number;
}

export interface ExperienceItem {
  id: string;
  ownerUid?: string;
  role: string;
  organization: string;
  period: string;
  section: ExperienceSection;
  summary?: string;
  highlights: string[];
  sortOrder: number;
}

export interface CoreExpertiseItem {
  index: string;
  title: string;
  description: string;
}

export interface TechnicalSkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}
