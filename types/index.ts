export interface Profile {
  name: string;
  firstName: string;
  title: string;
  tagline: string;
  headline: string;
  roles: string[];
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
  avatar: string;
  bio: string[];
  currentlyLearning: string[];
  yearsOfExperience: number;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: "github" | "linkedin" | "mail" | "phone" | "twitter" | "instagram";
}

export interface CodingProfile {
  id: string;
  platform: string;
  username: string;
  url: string;
  stats: { label: string; value: string }[];
  icon: "github" | "leetcode" | "codechef" | "gfg" | "linkedin";
}

export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  id: string;
  category: string;
  icon: string;
  skills: Skill[];
}

export type ProjectCategory =
  | "AI/ML"
  | "Flutter"
  | "Web"
  | "Data Analytics"
  | "Full Stack";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  category: ProjectCategory;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  points: string[];
  tags: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  score: string;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  message: string;
  avatar: string;
}

export interface NavItem {
  label: string;
  href: string;
}
