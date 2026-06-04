export type StatItem = {
  label: string;
  value: string;
};

export type Profile = {
  name: string;
  role: string;
  summary: string;
  linkedin: string;
  email: string;
  careerGoal: string;
  availability?: string;
  techStack?: string[];
};

export type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
};

export type ProjectItem = {
  title: string;
  category: "Full Stack" | "AI & Tools" | "Next.js/Frontend";
  tech: string[];
  href?: string;
  highlight?: string | null;
  description?: string;
  live?: boolean;
};

export type SkillsGroups = Record<string, string[]>;

export type PortfolioData = {
  profile: Profile;
  stats: StatItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillsGroups;
  achievements: string[];
  certifications: string[];
};
