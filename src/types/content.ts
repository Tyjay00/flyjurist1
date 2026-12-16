export type ActiveView =
  | 'home'
  | 'about'
  | 'services'
  | 'team'
  | 'blog';

export type ServiceTrack =
  | 'regulatory-advisory'
  | 'market-development'
  | 'data-intelligence'
  | 'policy-research';

export interface ServicePillar {
  id: ServiceTrack;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  stakeholders: string;
  image?: string;
  imageAlt?: string;
  objectPosition?: 'center' | 'top';
}

export interface ExternalPortal {
  id: 'aviation-indaba' | 'lenono-foundation' | 'magazine';
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  objectPosition?: 'center' | 'top';
  images?: {
    src: string;
    alt: string;
    objectPosition?: 'center' | 'top';
  }[];
  url: string;
  ctaLabel: string;
}

export type BriefingCategory =
  | 'All Stories'
  | 'Regulatory & SACAA'
  | 'Safety & Human Factors'
  | 'Airspace & Treaties'
  | 'Moot Court & Youth'
  | 'Transformation & Talent';

export interface LegalCitation {
  ref: string;
  statute: string;
  note: string;
}

export interface BriefingArticle {
  id: string;
  slug: string;
  category: Exclude<BriefingCategory, 'All Stories'>;
  title: string;
  deck: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  objectPosition?: 'center' | 'top';
  originalUrl?: string;
  paragraphs: string[];
  pullQuote: string;
  citations: LegalCitation[];
}

export interface YouTubeVideo {
  id: string;
  title: string;
  tag: string;
  thumbnail: string;
  url: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  focusAreas: string[];
  portrait?: string;
  portraitAlt?: string;
}

export interface ExpertAdvisor {
  name: string;
  title: string;
}
