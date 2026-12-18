export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export type RoutePath =
  | '/'
  | '/about'
  | '/company'
  | '/team'
  | '/services'
  | '/services/product-development'
  | '/services/software-services'
  | '/services/testing'
  | '/services/consulting'
  | '/industries'
  | '/industries/automotive'
  | '/industries/aerospace'
  | '/industries/agriculture'
  | '/industries/medical'
  | '/delivery-models'
  | '/talent'
  | '/case-studies'
  | '/insights'
  | '/careers'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/styleguide'
  | '/sitemap';

export interface RouteMeta {
  path: RoutePath;
  title: string;
  description: string;
  label: string;
  section: 'Primary' | 'Services' | 'Industries' | 'Company' | 'Resources' | 'Legal';
}

export interface ServiceCapability {
  title: string;
  summary: string;
  activities: string[];
  deliverables: string[];
}

export interface ServiceDetail {
  slug: 'product-development' | 'software-services' | 'testing' | 'consulting';
  path: RoutePath;
  navLabel: string;
  headline: string;
  lead: string;
  overview: string;
  capabilities: ServiceCapability[];
  workflow: { step: string; detail: string }[];
  clientInputs: string[];
  relatedPaths: RoutePath[];
}

export interface IndustryDetail {
  slug: 'automotive' | 'aerospace' | 'agriculture' | 'medical';
  path: RoutePath;
  name: string;
  headline: string;
  lead: string;
  overview: string;
  scopeNote: string;
  focusAreas: { title: string; detail: string }[];
  standardsAndProtocols: { category: string; items: string[] }[];
  recommendedServices: RoutePath[];
}

export interface DeliveryModel {
  id: 'staff-augmentation' | 'offshore-support' | 'automation';
  name: string;
  tagline: string;
  description: string;
  bestFor: string;
  governance: string[];
  typicalOutputs: string[];
}

export interface LeadershipProfile {
  name: string;
  initials: string;
  role: string;
  din?: string;
  summary: string;
  qualifications: string;
  focusAreas: string[];
}

export interface JobOpening {
  id: string;
  title: string;
  location: string;
  experience: string;
  openings: number;
  domain: 'Embedded Software' | 'Hardware' | 'HMI';
  summary: string;
  skills: string[];
}

export interface CaseStudyTemplate {
  id: string;
  domain: string;
  title: string;
  statusNote: string;
  problemStatement: string;
  engineeringScope: string[];
  verificationApproach: string[];
  expectedArtifacts: string[];
}

export interface TechnicalInsight {
  id: string;
  topic: string;
  readTime: string;
  title: string;
  summary: string;
  keyTakeaways: string[];
  relatedService: RoutePath;
}
