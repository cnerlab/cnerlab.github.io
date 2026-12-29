// src/types/index.ts

export interface LabInfo {
  shortName: string;
  fullName: string;
  tagline: string;
  establishedYear: number;
  department: string;
  institution: string;
  institutionShort: string;
  room: string;
  addressLines: string[];
  email: string;
  githubUrl: string;
  websiteUrl: string;
  collegeUrl: string;
  scholarUrl: string;
  aboutSummary: string;
  vision: string;
  coreObjectives: string[];
  fundamentalResearch: string[];
  appliedResearch: string[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
}

export interface ResearchTheme {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  tags: string[];
  icon: 'Brain' | 'Activity' | 'MessageSquare' | 'Cpu';
}

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
  points: string[];
}

export interface LabProject {
  id: string;
  title: string;
  funder?: string;
  amount?: string;
  status?: 'Funded' | 'Proposal Submitted' | 'Ongoing' | 'Completed';
  year?: string;
  investigators: string[];
  collaborators?: string[];
  summary: string;
  tags?: string[];
}

export interface StudentTopic {
  code: string;
  track: 'BCI MI-ErrP' | 'Rare Event Detection' | 'Brain-to-Text';
  title: string;
  summary: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  year: number;
  type: 'Journal' | 'Conference' | 'Preprint';
  doi?: string;
  url?: string;
  bibtex: string;
  tags: string[];
}

export interface FacilityItem {
  id: string;
  name: string;
  category: 'EEG Acquisition' | 'Computing' | 'Hardware & Edge AI' | 'Lab Space';
  location: string;
  description: string;
  specs: string[];
  imageUrl: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'Faculty' | 'PhD Scholar' | 'PG / M.Tech' | 'Undergraduate' | 'Alumni';
  department: string;
  affiliation: string;
  bio: string;
  interests: string[];
  imageUrl?: string;
  email?: string;
  googleScholar?: string;
  github?: string;
  linkedin?: string;
}

export interface Collaborator {
  id: string;
  name: string;
  role?: string;
  affiliation?: string;
  area?: string;
}
