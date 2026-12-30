export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  location: string;
  period: string;
  status: string;
  website: string;
  logo: string;
  summary: string;
  details: string;
}

export interface MilestoneItem {
  id: string;
  title: string;
  category: 'Coursework' | 'Project' | 'Scholarship' | 'Goal';
  period: string;
  summary: string;
  details: string;
  link?: string;
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
}

export type PaletteId = 'emerald' | 'sapphire' | 'teal' | 'slate';

export interface PortfolioData {
  theme?: PaletteId;
  profile: {
    name: string;
    role: string;
    heroTitle: string;
    heroLead: string;
    location: string;
    studentId: string;
    currentCourse: string;
    instructor: string;
    email: string;
    github: string;
    linkedin: string;
    portraitUrl: string;
    ctaLabel: string;
  };
  vision: {
    quote: string;
    ambitionsHeading: string;
    ambitionsBody: string;
    firstStepHeading: string;
    firstStepIntro: string;
    closingDua: string;
  };
  education: EducationItem[];
  milestones: MilestoneItem[];
  principles: PrincipleItem[];
  skills: string[];
  updatedAt: string;
}
