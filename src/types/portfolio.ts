export interface WorkExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  type: string;
  summary: string;
  keyWins: {
    title: string;
    description: string;
    impact: string;
    badgeColor: 'blue' | 'red' | 'yellow' | 'green';
  }[];
  techStack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  period: string;
  description: string;
  highlights: string[];
  techStack: string[];
  metrics?: string;
  liveUrl?: string;
  githubUrl?: string;
  category: 'ai' | 'webrtc' | 'fullstack';
  accentColor: 'blue' | 'red' | 'yellow' | 'green';
}

export interface MetricItem {
  id: string;
  stat: string;
  label: string;
  subtext: string;
  detail: string;
  iconName: string;
  color: 'blue' | 'green' | 'yellow' | 'red';
  progressFrom?: number;
  progressTo?: number;
}

export interface SkillGroup {
  category: string;
  icon: string;
  description: string;
  color: 'blue' | 'red' | 'yellow' | 'green';
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
  }[];
}

export interface SpokenLanguage {
  language: string;
  proficiency: string;
  flagEmoji: string;
  nativeScript?: string;
}

export interface ResumeData {
  name: string;
  role: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
  };
  summary: string;
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    details: string;
  };
  spokenLanguages: SpokenLanguage[];
  metrics: MetricItem[];
  experience: WorkExperienceItem[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
}
