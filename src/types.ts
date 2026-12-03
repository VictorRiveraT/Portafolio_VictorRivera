export type Locale = 'es' | 'en';

export type LocalizedText = {
  es: string;
  en: string;
};

export type ProjectCategory = 'architecture' | 'ml' | 'systems';

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  course: LocalizedText;
  term: string;
  category: ProjectCategory;
  featured?: boolean;
  role: LocalizedText;
  teamSize: number;
  tagline: LocalizedText;
  summary: LocalizedText;
  highlights: {
    es: string[];
    en: string[];
  };
  metrics?: LocalizedText;
  languages: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  screenshotUrl?: string;
  diagramType:
    | 'microservices'
    | 'transformer'
    | 'plm'
    | 'iot'
    | 'ml-scratch'
    | 'bert'
    | 'streaming'
    | 'blockchain'
    | 'compiler';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform?: string;
  year: string;
  category: 'ai-ml' | 'cloud-arch' | 'data-agile';
  credentialUrl?: string;
  skills: string[];
}

export type CareerMilestoneCategory = 'university' | 'work' | 'cert' | 'grad';

export interface CareerMilestone {
  category: CareerMilestoneCategory;
  label: LocalizedText;
}

export interface CareerHorizon {
  phase: LocalizedText;
  timeframe: string;
  title: LocalizedText;
  description: LocalizedText;
  milestones: CareerMilestone[];
}

export interface HobbyItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: 'music' | 'cpu' | 'book' | 'users';
}

export interface SoftSkillReflection {
  id: string;
  name: LocalizedText;
  reflection: LocalizedText;
  icon: 'compass' | 'users' | 'clock' | 'sparkles';
}

export interface StarExample {
  id: string;
  shortLabel: LocalizedText;
  competency: LocalizedText;
  contextTitle: LocalizedText;
  situation: LocalizedText;
  task: LocalizedText;
  action: LocalizedText;
  result: LocalizedText;
}

export interface AwardItem {
  id: string;
  title: LocalizedText;
  organization: LocalizedText;
  year: string;
  distinction: LocalizedText;
  description: LocalizedText;
  type: 'international' | 'program' | 'national' | 'volunteer';
  evidenceUrl?: string;
  evidenceType?: 'image' | 'pdf';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: LocalizedText;
  quote: LocalizedText;
}
