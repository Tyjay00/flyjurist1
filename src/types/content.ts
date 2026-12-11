export type ActiveView =
  | 'home'
  | 'about'
  | 'services'
  | 'platforms'
  | 'insights'
  | 'magazine';

export type ServiceTrack =
  | 'regulatory-advisory'
  | 'market-development'
  | 'data-intelligence'
  | 'policy-research';

export type PlatformId =
  | 'aviation-indaba'
  | 'moot-court'
  | 'magazine-platform';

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

export interface IndustryPlatform {
  id: PlatformId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  objectPosition?: 'center' | 'top';
  targetView?: ActiveView;
}

export type BriefingCategory =
  | 'All Briefings'
  | 'Regulatory & SACAA'
  | 'Safety & Human Factors'
  | 'Airspace & Treaties'
  | 'Moot Court & Youth';

export interface LegalCitation {
  ref: string;
  statute: string;
  note: string;
}

export interface BriefingArticle {
  id: string;
  slug: string;
  category: Exclude<BriefingCategory, 'All Briefings'>;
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
  paragraphs: string[];
  pullQuote: string;
  citations: LegalCitation[];
}

export type MagazineTopic =
  | 'All Articles'
  | 'Editorial'
  | 'Policy & Regulation'
  | 'Innovation & Research'
  | 'Business & Connectivity'
  | 'Sustainability'
  | 'People & Skills';

export interface MagazineArticleEntry {
  number: string;
  title: string;
  author: string;
  topic: Exclude<MagazineTopic, 'All Articles'>;
  readTime: string;
  pageRange: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
}

export interface MagazineIssue {
  id: string;
  volume: string;
  title: string;
  subtitle: string;
  releasePeriod: string;
  officialUrl: string;
  pdfDownloadUrl: string;
  editorialEmail: string;
  advertsEmail: string;
  coverImage: string;
  coverAlt: string;
  launchImage: string;
  launchAlt: string;
  chiefEditorQuote: string;
  editorsNote: string;
  coPublishers: { name: string; role: string; url: string }[];
  editorialTeam: { name: string; role: string }[];
  articles: MagazineArticleEntry[];
}

export interface IndabaSession {
  id: string;
  time: string;
  track: 'Policy & Regulation' | 'Safety & 4IR' | 'Finance & Fleet' | 'Moot Court';
  title: string;
  speakers: string;
  venue: string;
  summary: string;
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
