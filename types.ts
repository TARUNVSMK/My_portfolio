
export interface Project {
  title: string;
  description: string;
  tech: string[];
  impact: string;
  link?: string;
  github?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Achievement {
  title: string;
  count: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  description: string;
}

export interface Language {
  name: string;
  proficiency: string;
}
