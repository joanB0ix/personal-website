export interface NowItemLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NowItem {
  label: string;
  text: string;
  link?: NowItemLink;
}

export interface ExperienceHighlight {
  label: string;
  text: string;
}

export interface ExperienceRole {
  title: string;
  period: string;
  workMode?: string;
  headlineMetric?: string;
  highlights: ExperienceHighlight[];
  stack: string[];
}

export interface ExperienceItem {
  company: string;
  department?: string;
  period: string;
  compactPeriod?: string;
  location: string;
  url?: string;
  featured?: boolean;
  roles: ExperienceRole[];
}

export interface SocialLink {
  label: string;
  shortLabel: string;
  handle: string;
  href: string;
}
