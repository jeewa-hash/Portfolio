export interface SkillItem {
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'databases' | 'ai' | 'tools';
  context?: string;
  icon?: string;
  levelBadge?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'AI & Mobile' | 'Enterprise' | 'Full-Stack' | 'Systems';
  description: string;
  keyContributions: string[];
  technologies: string[];
  metrics?: string[];
  githubUrl?: string;
  dockerUrl?: string;
  demoUrl?: string;
  image: string;
  featured: boolean;
  type: 'Research & AI' | 'Industry Enterprise' | 'Full-Stack Application';
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  duration: string;
  period: string;
  type: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  domains: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  specialization: string;
  description: string;
  highlights: string[];
  coreModules: string[];
}

export interface ResearchItem {
  title: string;
  institution: string;
  status: string;
  abstract: string;
  keyInnovations: string[];
  technologies: string[];
  datasetAndModel: string;
}
