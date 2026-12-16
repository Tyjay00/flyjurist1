import {
  BriefingArticle,
  ExpertAdvisor,
  ExternalPortal,
  ServicePillar,
  TeamMember,
  YouTubeVideo,
} from '../types/content';
import { ALL_ORIGINAL_BLOG_POSTS } from './blogArchive';

import wordmarkLogo from '../assets/site/flying_jurist_wordmark.png';
import footerLogo from '../assets/site/flying_logo_footer.png';
import ceoAngeloDube from '../assets/site/ceo_angelo_dube.jpg';
import hiSiphoMangesi from '../assets/site/hi_sipho_mangesi.jpg';
import bdKeke from '../assets/site/bd_keke.png';
import invVuyolwethu from '../assets/site/team_member_4.png';
import indabaSpeakers from '../assets/site/indaba_speakers.jpg';
import magazineLaunch from '../assets/site/magazine_launch.jpeg';
import capeTownConvention from '../assets/site/cape_town_convention.jpeg';
import indabaAudience from '../assets/site/indaba_audience.jpeg';
import avIndabaBanner from '../assets/site/av_indaba_banner.jpg';
import mootCourt from '../assets/site/moot_court.jpg';
import sacaaReport from '../assets/site/sacaa_report.png';
import mentalHealth from '../assets/site/mental_health.jpg';
import flydubaiIncident from '../assets/site/flydubai_incident.jpeg';
import lanseriaGrowth from '../assets/site/lanseria_growth.jpg';
import orionCub from '../assets/site/orion_cub.jpg';
import hangarConv from '../assets/site/hangar_conv.jpg';
import introFlight from '../assets/site/intro_flight.jpg';
import saaHeroAircraft from '../assets/images/saa_hero_aircraft_1797382300630.jpg';
import lenonoHeroIndaba from '../assets/site/lenono_hero_9608.jpg';
import indabaLenono9390 from '../assets/site/indaba_lenono_9390.jpg';
import indabaLenono9272 from '../assets/site/indaba_lenono_9272.jpg';
import indabaLenono9167 from '../assets/site/indaba_lenono_9167.jpg';
import indabaLenono9677 from '../assets/site/indaba_lenono_9677.jpg';
import indabaLenono96511 from '../assets/site/indaba_lenono_96511.jpg';
import lenonoFoundationImg from '../assets/site/lenono_9222.jpg';
import menteeImg from '../assets/site/mentee.jpg';
import magIssueCover from '../assets/site/mag_issue_001_cover.jpg';
import magTestingFuture from '../assets/site/mag_testing-the-future.jpg';
import magProspectsGrowth from '../assets/site/mag_prospects-of-growth.jpg';
import magAamAfrica from '../assets/site/mag_advanced-air-mobility-in-africa.jpg';
import magClearedGreen from '../assets/site/mag_cleared-for-green-take-off.jpg';
import magSurvivalUas from '../assets/site/mag_survival-or-bright-prospects.jpg';
import magWindTunnel from '../assets/site/mag_wind-tunnel-testing-workforce.jpg';

export const SITE_ASSETS = {
  wordmarkLogo,
  footerLogo,
  heroRunway: introFlight,
  heroWidebody: saaHeroAircraft,
  hangarPilot: hangarConv,
  orionCub,
  capeTownConvention,
  indabaSpeakers,
  indabaAudience,
  avIndabaBanner,
  magazineLaunch,
  mootCourt,
  sacaaReport,
  mentalHealth,
  flydubaiIncident,
  lanseriaGrowth,
  ceoAngeloDube,
  hiSiphoMangesi,
  bdKeke,
  invVuyolwethu,
  mentee: menteeImg,
  lenonoHeroIndaba,
  indabaLenono9390,
  indabaLenono9272,
  indabaLenono9167,
  indabaLenono9677,
  indabaLenono96511,
  lenonoFoundationImg,
  magIssueCover,
  magTestingFuture,
  magProspectsGrowth,
  magAamAfrica,
  magClearedGreen,
  magSurvivalUas,
  magWindTunnel,
} as const;

export const EXTERNAL_LINKS = {
  magazine: 'https://futureofaviationafrica.com/',
  aviationIndaba: 'https://aviationindaba.com/',
  lenonoFoundation: 'https://www.lenonofoundation.co.za/',
  flyingJuristSite: 'https://flyingjurist.co.za/',
  youtubeChannel: 'https://www.youtube.com/@FlyingJurist',
  facebook: 'https://www.facebook.com/angelo.dube.98',
  twitter: 'https://twitter.com/flyingjurist',
  instagram: 'https://www.instagram.com/flyingjurist/',
} as const;

export const CONTACT_DETAILS = {
  company: 'Flying Jurist (Pty) Ltd',
  city: 'Johannesburg, South Africa',
  hours: 'Monday – Saturday · 08:00 – 17:00 SAST',
  generalEmail: 'info@flyingjurist.co.za',
  indabaEmail: 'communications@flyingjurist.co.za',
  socialHandle: '@flyingjurist',
};

export const FIRM_OVERVIEW = {
  tagline: 'Shaping the Future of Aviation in Africa',
  homeLead:
    'Flying Jurist is an aviation consulting and advisory firm dedicated to advancing the aviation industry across Africa. We operate at the intersection of aviation law, policy, regulation, commercial strategy and industry development, providing specialised expertise and practical solutions to clients across the aviation ecosystem.',
  homeSecondary:
    'Through our advisory services, foundation partnerships, conferences, and research initiatives, we work with stakeholders to navigate complexity, unlock opportunities and contribute to a more connected, competitive and sustainable African aviation industry.',
  homeCollaboration:
    'Flying Jurist recognises that advancing African aviation requires collaboration across institutions, industry and markets. We engage with aviation authorities, governments, airlines, airports, financial institutions, international organisations, academic institutions and technology partners to develop relationships that support industry growth and innovation.',
  homeStrength:
    'Our strength lies in bringing together multidisciplinary expertise and industry experience. Through our leadership and network of specialists, we combine legal, regulatory, technical and commercial perspectives to deliver solutions responsive to the evolving needs of the aviation industry.',
  aboutParagraphs: [
    'Flying Jurist is an aviation consulting and advisory firm dedicated to shaping the future of aviation across Africa. We work at the intersection of aviation law, policy, regulation, commercial strategy and industry development, providing specialised expertise to help navigate the complexities of an evolving aviation sector.',
    'We work with a diverse range of stakeholders, including governments, aviation regulators, international organisations, airlines, airports, investors, financial institutions, educational institutions and private-sector industry participants. Through research, advisory services, strategic partnerships and capacity-building initiatives, we contribute to strengthening aviation institutions, improving the regulatory environment and advancing sustainable aviation development across Africa.',
    'At Flying Jurist, we believe that the future of African aviation will be shaped by innovation, effective institutions, sound regulation, investment and the development of the skills and expertise needed to support a competitive industry. We are committed to contributing to this future by providing solutions that are practical, forward-looking and responsive to the needs of our clients and the broader aviation ecosystem.',
  ],
  vision:
    'To be a leading aviation advisory and consulting firm contributing to the advancement of a progressive, innovative and globally competitive aviation industry in Africa.',
  mission:
    'To provide specialised legal, regulatory, policy and commercial advisory services that strengthen aviation institutions, unlock investment opportunities and support the sustainable development of the African aviation industry.',
  commitmentToAfrica: [
    "Flying Jurist recognises the significant potential of aviation to contribute to Africa's economic development, regional connectivity, trade, tourism, industrialisation and employment creation.",
    "We are committed to supporting initiatives that strengthen the continent's aviation ecosystem, promote regional cooperation, encourage investment and create opportunities for innovation and skills development.",
    'Through our work, we seek to contribute to an aviation industry that is not only connected to global markets but also capable of generating meaningful economic and social value across the continent.',
  ],
  ecosystemStakeholders: [
    { label: 'Governments & Regulators', detail: 'Civil aviation authorities, ministries, and regional oversight bodies' },
    { label: 'Airlines & Airports', detail: 'Scheduled carriers, charter operators, infrastructure hubs, and ATOs' },
    { label: 'Investors & Financiers', detail: 'Aircraft lessors, development banks, and institutional capital partners' },
    { label: 'Academia & Foundations', detail: 'Law faculties, research councils, and Lenono Foundation youth pathways' },
  ],
};

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'regulatory-advisory',
    index: '01',
    title: 'Regulatory Advisory',
    shortTitle: 'Regulatory Advisory',
    summary:
      'Global specialist network in aviation law, regulatory compliance, unmanned aircraft systems (UAS), aviation training, and aviation logistics.',
    description:
      'Our advisory services bring together a global network of specialists in aviation law, regulatory compliance, unmanned aircraft systems (UAS), aviation training and aviation logistics. We provide tailored advisory support to airlines, aviation businesses, industry stakeholders, regulators and governments, helping them navigate complex legal and regulatory environments, strengthen institutional and operational capacity, manage risk and meet compliance obligations.',
    deliverables: [
      'Aviation law & statutory compliance advisory (Civil Aviation Act 13 of 2009 & SACAR)',
      'Unmanned Aircraft Systems (UAS / Part 101) operational approvals & governance',
      'Aviation training organisation (ATO) regulatory alignment & operational capacity',
      'Aviation logistics, bilateral traffic rights & cross-border risk management',
    ],
    stakeholders: 'Airlines · Aviation Businesses · Regulators · Governments',
    image: SITE_ASSETS.capeTownConvention,
    imageAlt: 'Prof. Dr. Angelo Dube at the 2-REG McGill Cape Town Convention Conference at UNISA',
    objectPosition: 'top',
  },
  {
    id: 'market-development',
    index: '02',
    title: 'Market Development',
    shortTitle: 'Market Development',
    summary:
      'High-level industry dialogues, strategic partnerships, mentorship programmes, and career exhibitions advancing access and commercial growth.',
    description:
      "We create initiatives, partnerships and commercial opportunities that contribute to the growth of Africa's aviation industry. Through Aviation Indaba, we facilitate high-level dialogue, industry collaboration, knowledge exchange and engagement on policy and investment priorities. Through our partnership with the Lenono Foundation and aviation career exhibitions, we promote skills development, expand access to aviation opportunities and support a more inclusive and diverse industry.",
    deliverables: [
      'Aviation Indaba convening policy, investment & commercial leaders',
      'Mentorship programmes, Hangar Conversations & Lenono Foundation NPC pathways',
      'Aviation career exhibitions expanding access across rural & underserved talent',
      'Cross-border commercial partnerships, fleet advisory & stakeholder alignment',
    ],
    stakeholders: 'Industry Leaders · Investors · Emerging Aviators · Foundations',
    image: SITE_ASSETS.hangarPilot,
    imageAlt: 'South African commercial pilot in uniform standing beside a ZS-registered Cessna aircraft',
    objectPosition: 'top',
  },
  {
    id: 'data-intelligence',
    index: '03',
    title: 'Data and Intelligence',
    shortTitle: 'Data & Intelligence',
    summary:
      'Credible continental insights delivered through Future of Aviation in Africa Magazine, Flying Jurist Blog, and Country Correspondents.',
    description:
      'We provide aviation data, research and market intelligence to support informed decision-making across the African aviation industry. Through the Future of Aviation in Africa Magazine, the Flying Jurist Blog, and our network of Country Correspondents across the continent, we deliver credible insights into industry developments, emerging trends, market dynamics, investment opportunities and regulatory changes.',
    deliverables: [
      'Future of Aviation in Africa Magazine executive journalism & research digests',
      'Flying Jurist Blog tracking SACAA filings, safety events & treaty rulings',
      'Continental network of Country Correspondents delivering regional intelligence',
      'Market dynamics, route opportunity & regulatory change briefings',
    ],
    stakeholders: 'Executives · Market Analysts · Financiers · Policymakers',
    image: SITE_ASSETS.sacaaReport,
    imageAlt: 'South African aviation sector data and representation analysis across operational roles',
    objectPosition: 'top',
  },
  {
    id: 'policy-research',
    index: '04',
    title: 'Policy Research',
    shortTitle: 'Policy Research',
    summary:
      'Evidence-based research examining legislation, institutional frameworks, and market conditions shaping competitive African skies.',
    description:
      "We undertake policy research and analysis to inform aviation-sector development, institutional strengthening and regulatory reform across Africa. Our work examines the policies, legislation, institutional frameworks and market conditions shaping the industry's growth, competitiveness and sustainability. We provide evidence-based insights and advisory support to address emerging policy challenges, strengthen regulatory frameworks and advance reforms that will shape the future of aviation in Africa.",
    deliverables: [
      'Continental legislation & institutional governance evaluations',
      'SAATM, Yamoussoukro Decision & AfCFTA air transport policy research',
      'Airport infrastructure, aerotropolis & general aviation sustainability studies',
      'Evidence-based regulatory reform proposals for ministries and authorities',
    ],
    stakeholders: 'Ministries · Civil Aviation Authorities · Academic Institutions · Think Tanks',
    image: SITE_ASSETS.avIndabaBanner,
    imageAlt: 'International civil aviation policy assembly and institutional research forum',
    objectPosition: 'center',
  },
];

export const EXTERNAL_PORTALS: ExternalPortal[] = [
  {
    id: 'aviation-indaba',
    title: 'Aviation Indaba',
    subtitle: 'aviationindaba.com',
    description:
      'Africa’s premier aviation dialogue bringing together regulators, airlines, airports, investors, and academia in Sandton to unlock sustainable connectivity, infrastructure investment, and regulatory harmonisation.',
    highlights: [
      'Ministerial & civil aviation authority policy roundtables',
      'Airline fleet finance, cargo growth & commercial partnerships',
      'Integrated air transport & infrastructure investment dialogues',
    ],
    image: SITE_ASSETS.lenonoHeroIndaba,
    imageAlt: 'Aviation Indaba delegates seated in plenary discussion inside the conference hall',
    objectPosition: 'center',
    images: [
      {
        src: SITE_ASSETS.lenonoHeroIndaba,
        alt: 'Aviation Indaba delegates seated in plenary discussion inside the conference hall',
        objectPosition: 'center',
      },
      {
        src: SITE_ASSETS.indabaLenono9390,
        alt: 'Aviation Indaba panel speakers onstage in front of the Flying Jurist and Aviation Indaba backdrop',
        objectPosition: 'top',
      },
      {
        src: SITE_ASSETS.indabaLenono9272,
        alt: 'Keynote speaker addressing delegates at the Aviation Indaba podium',
        objectPosition: 'top',
      },
      {
        src: SITE_ASSETS.indabaLenono9167,
        alt: 'Prof. Dr. Angelo Dube conversing with delegates during Aviation Indaba',
        objectPosition: 'top',
      },
      {
        src: SITE_ASSETS.indabaLenono9677,
        alt: 'Aviation Indaba participants reviewing policy discussions at roundtable tables',
        objectPosition: 'top',
      },
      {
        src: SITE_ASSETS.indabaLenono96511,
        alt: 'Aviation industry executives and emerging professionals networking at Aviation Indaba',
        objectPosition: 'top',
      },
    ],
    url: EXTERNAL_LINKS.aviationIndaba,
    ctaLabel: 'Visit Aviation Indaba',
  },
  {
    id: 'lenono-foundation',
    title: 'Lenono Foundation',
    subtitle: 'lenonofoundation.co.za',
    description:
      'Our philanthropic implementation partner committed to aviation and aerospace youth development—changing lives through education, specialised skills pathways, career expos, and opportunity for young people across Africa.',
    highlights: [
      'Expanding aerospace education & training for young & rural communities',
      'Joint Nelson Mandela Day Career Expos at Lanseria & regional airfields',
      'Connecting aspiring aviators & engineers to industry mentorship',
    ],
    image: SITE_ASSETS.lenonoFoundationImg,
    imageAlt: 'Lenono Foundation and Flying Jurist leaders engaging high school learners at aviation outreach',
    objectPosition: 'top',
    url: EXTERNAL_LINKS.lenonoFoundation,
    ctaLabel: 'Visit Lenono Foundation',
  },
  {
    id: 'magazine',
    title: 'The Future of Aviation in Africa',
    subtitle: 'futureofaviationafrica.com · Issue 001',
    description:
      'Co-published by Aviation Indaba, Flying Jurist, and the CSIR—delivering accessible, research-informed perspectives on aviation sandboxes, advanced air mobility, sustainable aviation fuel, and wind tunnel testing.',
    highlights: [
      'Issue 001 now published with PDF & full digital edition online',
      'Co-published with Aviation Indaba & CSIR Aerospace',
      'Showcasing African air law, engineering & economic scholarship',
    ],
    image: SITE_ASSETS.magIssueCover,
    imageAlt: 'Issue 001 cover of The Future of Aviation in Africa Magazine',
    objectPosition: 'center',
    url: EXTERNAL_LINKS.magazine,
    ctaLabel: 'Visit Magazine Site',
  },
];

export const YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: '9y5Rj4ICSkA',
    title: 'Orion Cub – A Proudly South African Aircraft',
    tag: 'Featured Documentary',
    thumbnail: 'https://i.ytimg.com/vi/9y5Rj4ICSkA/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=9y5Rj4ICSkA',
  },
  {
    id: 'M2EChCNPccw',
    title: 'Aviation Indaba 2025 – Power FM Interview with Prof. Angelo Dube',
    tag: 'Broadcast Feature',
    thumbnail: 'https://i.ytimg.com/vi/M2EChCNPccw/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=M2EChCNPccw',
  },
  {
    id: 'qvoxXSQQ5DA',
    title: 'Prof. Angelo Dube Speaks on Aviation Indaba',
    tag: 'Leadership Keynote',
    thumbnail: 'https://i.ytimg.com/vi/qvoxXSQQ5DA/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=qvoxXSQQ5DA',
  },
  {
    id: '3_OMvwMHSXM',
    title: 'Aviation Indaba 2025 – Sandton Johannesburg',
    tag: 'Conference Highlight',
    thumbnail: 'https://i.ytimg.com/vi/3_OMvwMHSXM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=3_OMvwMHSXM',
  },
  {
    id: 't207QVmhtUk',
    title: 'ATNS Career Expo – Kroonstad Airfield',
    tag: 'Youth & Skills',
    thumbnail: 'https://i.ytimg.com/vi/t207QVmhtUk/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=t207QVmhtUk',
  },
  {
    id: 'fv82oQ5qfg8',
    title: 'West Coast Airshow Reflection & General Aviation Safety',
    tag: 'Safety Commentary',
    thumbnail: 'https://i.ytimg.com/vi/fv82oQ5qfg8/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=fv82oQ5qfg8',
  },
];

// Full unnumbered archive sourced directly from https://flyingjurist.co.za/blog/
const LOCAL_IMAGE_OVERRIDES: Record<string, string> = {
  'celebrating-25-years-of-the-cape-town-convention-global-aviation-experts-gather-in-cape-town':
    SITE_ASSETS.capeTownConvention,
  'launch-of-the-future-of-aviation-in-africa-magazine-a-huge-success':
    SITE_ASSETS.magazineLaunch,
  'a-very-timely-conference-sees-academia-and-the-aviation-industry-collaborate':
    SITE_ASSETS.indabaSpeakers,
  'mental-health-in-aviation-the-human-factor-we-cannot-afford-to-overlook-lessons-from-alt-academys-safety-meeting':
    SITE_ASSETS.mentalHealth,
  'the-state-of-south-african-aviation-what-sacaas-annual-report-tells-us-about-representation-in-the-aviation-sector':
    SITE_ASSETS.sacaaReport,
  'when-the-cockpit-became-the-threat-lessons-from-the-flydubai-fz1073-incident':
    SITE_ASSETS.flydubaiIncident,
  'from-or-tambo-to-the-rural-airfield-rethinking-aviations-economic-footprint-at-the-second-unisa-aerotropolis-symposium':
    SITE_ASSETS.avIndabaBanner,
  'lanseria-is-growing-but-can-the-infrastructure-keep-up':
    SITE_ASSETS.lanseriaGrowth,
  'flying-jurist-launches-african-aviation-law-moot-court-competition-to-develop-the-next-generation-of-aviation-lawyers':
    SITE_ASSETS.mootCourt,
  'from-inspiration-to-aspiration-flying-jurist-and-lenono-foundation-npc-mark-nelson-mandela-day-by-investing-in-africas-future-aviators':
    SITE_ASSETS.lenonoFoundationImg,
  'who-really-gets-to-fly-gender-power-and-the-unfinished-business-of-transformation-in-south-african-aviation':
    SITE_ASSETS.hangarPilot,
  'orion-cub-takes-centre-stage-at-aero-club-of-south-africas-air-week-2025':
    SITE_ASSETS.orionCub,
  'intro-flights-project':
    SITE_ASSETS.heroRunway,
  'hangar-conversations':
    SITE_ASSETS.hangarPilot,
  'aviation-indaba':
    SITE_ASSETS.indabaAudience,
  'mentorship-project':
    SITE_ASSETS.mentee,
};

export const BLOG_ARTICLES: BriefingArticle[] = ALL_ORIGINAL_BLOG_POSTS.map((post) => ({
  ...post,
  image: LOCAL_IMAGE_OVERRIDES[post.slug] || post.image || SITE_ASSETS.heroRunway,
}));

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'prof-angelo-dube',
    name: 'Prof. Dr. Angelo Dube',
    role: 'Chief Executive Officer',
    credentials: 'LLD · Legal Scholar · Qualified Fixed-Wing Pilot',
    bio: 'A distinguished legal scholar, qualified fixed-wing pilot, and aviation law expert, Prof. Dube leads Flying Jurist with deep experience in academia, international air law, and aviation policy development. He champions aviation as a catalytic driver of African regional integration, serves as Chief Editor of The Future of Aviation in Africa Magazine, convenes the Aviation Indaba, and founded the Aviation Law Moot Court Competition.',
    focusAreas: [
      'South African & International Air Law',
      'SACAA Regulatory Compliance & Policy',
      'Cape Town & Montreal Convention Advisory',
    ],
    portrait: SITE_ASSETS.ceoAngeloDube,
    portraitAlt: 'Portrait of Prof. Dr. Angelo Dube, CEO of Flying Jurist',
  },
  {
    id: 'capt-sipho-mangesi',
    name: 'Capt. Sipho Mangesi',
    role: 'Head of Internationalisation',
    credentials: 'Commercial Pilot · Flight Instructor · APGroN Board Member',
    bio: 'Capt. Sipho Mangesi is a seasoned Commercial Pilot and Flight Instructor with 15 years’ experience in general aviation. Founder of I Fly Aviation and a Board Member of the Afrikan Peer Growth Network (APGroN), he has trained pilots across South Africa and Malawi while advancing cross-border operator alliances.',
    focusAreas: [
      'International Operator Alliances',
      'Aviation Training & Market Development',
      'Flight Safety & Human Factors',
    ],
    portrait: SITE_ASSETS.hiSiphoMangesi,
    portraitAlt: 'Portrait of Capt. Sipho Mangesi in pilot uniform inside the cockpit',
  },
  {
    id: 'keke-nzhadzhaba',
    name: 'Ms. Keke Nzhadzhaba',
    role: 'Business Development Officer',
    credentials: 'Aviation Strategist · Market & Stakeholder Engagement',
    bio: 'Ms. Keke Nzhadzhaba is a dynamic aviation strategist focused on market development, stakeholder engagement, and commercial growth. She drives the expansion of Flying Jurist’s advisory mandates, Aviation Indaba partnerships, and continental institutional relationships.',
    focusAreas: [
      'Commercial Strategy & Market Development',
      'Continental Stakeholder Relations',
      'Aviation Indaba & Media Partnerships',
    ],
    portrait: SITE_ASSETS.bdKeke,
    portraitAlt: 'Portrait of Ms. Keke Nzhadzhaba, Business Development Officer at Flying Jurist',
  },
  {
    id: 'vuyolwethu-musoke',
    name: 'Ms. Vuyolwethu Musoke',
    role: 'Investigative Scientist',
    credentials: 'Aviation Law Researcher · Forensic Investigation Specialist',
    bio: 'Ms. Vuyolwethu Musoke brings an operational and forensic perspective to applying aviation law within the African context, drawing on over 7 years of investigative experience in crime scene and technical evidence analysis.',
    focusAreas: [
      'Evidential & Safety Investigation Standards',
      'Data & Intelligence Research',
      'African Aviation Policy Analysis',
    ],
    portrait: SITE_ASSETS.invVuyolwethu,
    portraitAlt: 'Portrait of Ms. Vuyolwethu Musoke, Investigative Scientist at Flying Jurist',
  },
];

export const BOARD_OF_ADVISORS: ExpertAdvisor[] = [
  { name: 'Dr. William Keima', title: 'Board of Expert Advisors' },
  { name: 'David Swanepoel', title: 'Board of Expert Advisors' },
  { name: 'Adv. Anne-Lize Lourens', title: 'Board of Expert Advisors' },
  { name: 'Dr. Adejoke O. Adediran', title: 'Board of Expert Advisors' },
  { name: 'Dr. Brian Suckling', title: 'Board of Expert Advisors' },
];
