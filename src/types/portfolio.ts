export type Skill = {
  name: string;
  level: number;
  category: "Frontend" | "Styling" | "Tools";
};

export type Project = {
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  demoUrl?: string;
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  duration: string;
  achievements: string[];
};

export type SocialLink = {
  label: string;
  url: string;
};
