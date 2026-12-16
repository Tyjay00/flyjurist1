import {
  BriefingArticle,
  ExpertAdvisor,
  ExternalPortal,
  ServicePillar,
  TeamMember,
} from '../types/content';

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
    index: '01',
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
    index: '02',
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
    index: '03',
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

export const BLOG_ARTICLES: BriefingArticle[] = [
  {
    id: 'cape-town-convention-25',
    slug: 'celebrating-25-years-of-the-cape-town-convention',
    category: 'Airspace & Treaties',
    title: 'Celebrating 25 Years of the Cape Town Convention: Global Aviation Experts Gather in Cape Town',
    deck: 'Marking 25 years (2001–2026) of the Cape Town Convention and Aircraft Protocol at the 2-REG McGill UNISA Conference on international asset-based fleet finance.',
    author: 'Prof. Dr. Angelo Dube',
    authorRole: 'CEO & Aviation Law Specialist',
    publishedDate: 'November 28, 2026',
    readTime: '6 min read',
    featured: true,
    image: SITE_ASSETS.capeTownConvention,
    imageAlt: 'Prof. Dr. Angelo Dube beside the 2-REG McGill Cape Town Convention Conference banner in Cape Town',
    objectPosition: 'top',
    originalUrl: 'https://flyingjurist.co.za/2026/11/28/celebrating-25-years-of-the-cape-town-convention-global-aviation-experts-gather-in-cape-town/',
    paragraphs: [
      'Global aviation law practitioners, aircraft registries, financiers, and scholars convened at UNISA’s Parow Campus in Cape Town from 15–17 November 2026 to mark 25 years since the adoption of the Cape Town Convention on International Interests in Mobile Equipment and its Aircraft Equipment Protocol.',
      'For African carriers seeking fleet renewal, the Convention’s central commercial promise lies in predictability. International lessors price sovereign and repossession risk directly into monthly lease rentals and maintenance reserve terms.',
      'Where Civil Aviation Authorities honour Irrevocable De-Registration and Export Request Authorisations (IDERAs) strictly within statutory timelines, regional airlines unlock lower financing spreads and broader access to next-generation narrowbody and turboprop aircraft.',
      'Through Flying Jurist’s participation alongside 2-REG Guernsey Aircraft Registry, McGill Institute of Air and Space Law, and UNISA, the forum underscored why harmonised Southern African registry filings remain pivotal to continental fleet growth.',
    ],
    pullQuote:
      'Predictable IDERA and registry enforcement is the most effective legal lever African jurisdictions possess to lower airline fleet financing costs.',
    citations: [
      {
        ref: 'Treaty 01',
        statute: 'Cape Town Convention & Aircraft Equipment Protocol (2001)',
        note: 'Establishes international security interests in mobile airframes and engines plus IDERA remedies.',
      },
      {
        ref: 'Forum 02',
        statute: '2-REG McGill UNISA Conference (Nov 2026)',
        note: '25th anniversary symposium hosted at UNISA Parow Campus, Cape Town.',
      },
    ],
  },
  {
    id: 'launch-magazine-csir',
    slug: 'launch-of-the-future-of-aviation-in-africa-magazine-a-huge-success',
    category: 'Moot Court & Youth',
    title: 'Launch of The Future of Aviation in Africa Magazine a Huge Success',
    deck: 'CSIR, Flying Jurist, the Lenono Foundation NPC, and the Aviation Indaba launch Issue 001 at the Knowledge Commons Boardroom in Pretoria.',
    author: 'Flying Jurist Editorial',
    authorRole: 'Communications & Research Desk',
    publishedDate: 'November 25, 2026',
    readTime: '5 min read',
    featured: true,
    image: SITE_ASSETS.magazineLaunch,
    imageAlt: 'Launch of The Future of Aviation in Africa Magazine at CSIR Knowledge Commons in Pretoria',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2026/11/25/launch-of-the-future-of-aviation-in-africa-magazine-a-huge-success/',
    paragraphs: [
      'The resounding sentiment at the launch of The Future of Aviation in Africa Magazine at the Council for Scientific and Industrial Research (CSIR) in Pretoria was that the future of aviation on the African continent is in the hands of Africans themselves.',
      'The launch marked the culmination of a strategic partnership between the CSIR, Flying Jurist, the Lenono Foundation NPC, and the team behind Aviation Indaba.',
      'Guided by Lenono Foundation Board Member and practicing attorney Ms. Juliet Siwela as programme director, industry leaders, engineers, and scholars reflected on how accessible research strengthens African aviation policy, engineering, and investment.',
    ],
    pullQuote:
      'Africa must not merely consume aviation knowledge developed elsewhere—it must author and export solutions shaped for continental skies.',
    citations: [
      {
        ref: 'Publication',
        statute: 'The Future of Aviation in Africa · Issue 001',
        note: 'Full digital edition and downloadable PDF available at futureofaviationafrica.com.',
      },
    ],
  },
  {
    id: 'academia-industry-conference',
    slug: 'a-very-timely-conference-sees-academia-and-the-aviation-industry-collaborate',
    category: 'Airspace & Treaties',
    title: 'A Very Timely Conference Sees Academia and the Aviation Industry Collaborate',
    deck: 'Inside the McGill University, 2-REG Aircraft Registry, and UNISA collaboration examining aircraft finance and international asset security.',
    author: 'Prof. Dr. Angelo Dube',
    authorRole: 'CEO & Aviation Law Specialist',
    publishedDate: 'November 14, 2026',
    readTime: '4 min read',
    image: SITE_ASSETS.indabaSpeakers,
    imageAlt: 'Aviation legal speakers at the 2-REG McGill UNISA collaborative conference',
    objectPosition: 'top',
    originalUrl: 'https://flyingjurist.co.za/2026/11/14/a-very-timely-conference-sees-academia-and-the-aviation-industry-collaborate/',
    paragraphs: [
      'Bridging academic legal scholarship with airline and registry practice requires intentional forums where practitioners and researchers interrogate real operational constraints together.',
      'Hosted at UNISA’s Parow Campus in Cape Town in partnership with McGill University and 2-REG, the symposium placed African civil aviation registries and lessors in direct dialogue over asset-based aircraft financing.',
      'Through practical case studies on repossession certainty, insolvency alternatives, and cross-border engine leasing, delegates charted ways to deepen domestic legal expertise across the continent.',
    ],
    pullQuote:
      'When academia, registries, and airlines sit at the same table, statutory reform stops being theoretical and unlocks fleet capital.',
    citations: [
      {
        ref: 'Partner 01',
        statute: 'McGill University · 2-REG · UNISA',
        note: 'Collaborative air and space law symposium held in Cape Town.',
      },
    ],
  },
  {
    id: 'mental-health-flight-deck',
    slug: 'mental-health-in-aviation-alt-academy-safety-meeting',
    category: 'Safety & Human Factors',
    title: 'Mental Health in Aviation: The Human Factor We Cannot Afford to Overlook',
    deck: 'Lessons from Alt Academy’s Safety Meeting on balancing aeromedical fitness standards with confidential psychological support pathways for flight crew.',
    author: 'Capt. Sipho Mangesi',
    authorRole: 'Head of Internationalisation & Flight Instructor',
    publishedDate: 'November 8, 2026',
    readTime: '5 min read',
    featured: true,
    image: SITE_ASSETS.mentalHealth,
    imageAlt: 'Aviation safety meeting and industry roundtable on human factors and mental health',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2026/11/08/mental-health-in-aviation-the-human-factor-we-cannot-afford-to-overlook-lessons-from-alt-academys-safety-meeting/',
    paragraphs: [
      'Across global and African aviation corridors, pilot and air traffic controller mental wellbeing has moved from the periphery of human factors briefings to the centre of airworthiness policy. Yet stigma and fear of immediate medical grounding remain the single greatest barrier preventing crew members from seeking timely clinical support.',
      'Under Part 67 medical certification frameworks, designated aviation medical examiners (DAMEs) carry a heavy statutory responsibility to safeguard airspace safety. When regulatory guidance treats transient stress or treatable anxiety identically to disqualifying pathology, aircrew inevitably default to concealment rather than disclosure.',
      'A sustainable Southern African model pairs confidential peer-support programmes—aligned with ICAO Doc 9683 human factors principles—with transparent return-to-duty protocols discussed during Alt Academy’s safety engagement.',
    ],
    pullQuote:
      'Protecting the skies requires protecting the people who fly them; confidential clinical pathways strengthen rather than compromise aeromedical oversight.',
    citations: [
      {
        ref: 'Reg. 01',
        statute: 'SACAR Part 67',
        note: 'Medical certification classes, validity intervals, and DAME reporting obligations in South Africa.',
      },
      {
        ref: 'Doc. 02',
        statute: 'ICAO Doc 9683 / Manual of Civil Aviation Medicine',
        note: 'International benchmarks for crew peer-support and non-punitive psychological screening.',
      },
    ],
  },
  {
    id: 'sacaa-annual-report-representation',
    slug: 'state-of-south-african-aviation-sacaa-annual-report',
    category: 'Regulatory & SACAA',
    title: 'The State of South African Aviation: What SACAA’s Annual Report Tells Us About Representation',
    deck: 'Dissecting licensing demographics, oversight findings, and transformation benchmarks across pilots, air traffic controllers, and licensed aircraft engineers.',
    author: 'Ms. Vuyolwethu Musoke',
    authorRole: 'Investigative Scientist & Aviation Law Researcher',
    publishedDate: 'October 13, 2026',
    readTime: '6 min read',
    image: SITE_ASSETS.sacaaReport,
    imageAlt: 'South African aviation professionals across flight deck, ATC, maintenance, and RPAS operations',
    objectPosition: 'top',
    originalUrl: 'https://flyingjurist.co.za/2026/10/13/the-state-of-south-african-aviation-what-sacaas-annual-report-tells-us-about-representation-in-the-aviation-sector/',
    paragraphs: [
      'Safety governance and sector transformation in South African civil aviation intersect directly in the South African Civil Aviation Authority (SACAA) Annual Report. Behind headline compliance rates lie critical structural indicators on who enters—and remains in—licensed technical aviation careers.',
      'Reviewing active commercial pilot licences, aircraft maintenance engineer ratings, and remotely piloted aircraft system (RPAS) approvals reveals persistent bottlenecks at the hour-building and type-rating transition stages.',
      'Without structured mentorship bridges, accessible career pathways, and transparent Approved Training Organisation (ATO) funding models, early licensing gains fail to translate into senior command and engineering representation.',
    ],
    pullQuote:
      'Transformation in South African skies requires sustainable mentorship and institutional access beyond initial student licensing.',
    citations: [
      {
        ref: 'Statute 01',
        statute: 'Civil Aviation Act 13 of 2009 (SA)',
        note: 'Establishes SACAA oversight mandate, safety reporting, and transformation duties.',
      },
      {
        ref: 'Reg. 02',
        statute: 'SACAR Part 61 & Part 66',
        note: 'Governs pilot licensing, commercial progression, and aircraft maintenance engineer ratings.',
      },
    ],
  },
  {
    id: 'flydubai-fz1073-cockpit',
    slug: 'when-the-cockpit-became-the-threat-flydubai-fz1073',
    category: 'Airspace & Treaties',
    title: 'When the Cockpit Became the Threat: Lessons from the FlyDubai FZ1073 Incident',
    deck: 'Examining flight-deck authority, airline crew risk protocols, and cross-border criminal jurisdiction under Tokyo and Montreal air law frameworks.',
    author: 'Prof. Dr. Angelo Dube',
    authorRole: 'CEO & Aviation Law Specialist',
    publishedDate: 'September 30, 2026',
    readTime: '7 min read',
    image: SITE_ASSETS.flydubaiIncident,
    imageAlt: 'Commercial passenger jet on airport apron with ground response stairs deployed',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2026/09/30/when-the-cockpit-became-the-threat-lessons-from-the-flydubai-fz1073-incident/',
    paragraphs: [
      'High-profile flight-deck and cabin security incidents test the outer boundaries of aircraft commander authority under international air law. Whenever crew conduct or cockpit security breaks down, multiple state jurisdictions collide simultaneously: the State of Registration, the State of the Operator, and the State of Landing.',
      'Under the 1963 Tokyo Convention and the 2014 Montreal Protocol, clear evidentiary documentation, crew vetting, and two-person cockpit access rules are indispensable operational safeguards.',
      'For African carriers operating high-frequency regional and Middle East corridors, aligning Flight Operations Manuals with international security directives prevents protracted multi-jurisdictional liability exposure.',
    ],
    pullQuote:
      'Jurisdictional clarity and flight-deck governance must work seamlessly before an aircraft ever crosses international airspace.',
    citations: [
      {
        ref: 'Treaty 01',
        statute: 'Tokyo Convention (1963) & Montreal Protocol (2014)',
        note: 'Defines commander powers and extends jurisdiction to the State of Landing and Operator.',
      },
    ],
  },
  {
    id: 'unisa-aerotropolis-symposium',
    slug: 'from-or-tambo-to-the-rural-airfield-unisa-aerotropolis-symposium',
    category: 'Regulatory & SACAA',
    title: 'From OR Tambo to the Rural Airfield: Rethinking Aviation’s Economic Footprint at the Second UNISA Aerotropolis Symposium',
    deck: 'How multidisciplinary planning linking economists, lawyers, and engineers turns airports and rural airfields into engines of local value.',
    author: 'Flying Jurist Research Desk',
    authorRole: 'Policy & Infrastructure Analysis',
    publishedDate: 'September 9, 2026',
    readTime: '5 min read',
    image: SITE_ASSETS.avIndabaBanner,
    imageAlt: 'Second UNISA Aerotropolis Symposium policy dialogue',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2026/09/09/from-or-tambo-to-the-rural-airfield-rethinking-aviations-economic-footprint-at-the-second-unisa-aerotropolis-symposium/',
    paragraphs: [
      'Hosted by the UNISA Gauteng Region alongside the Colleges of Law, Economic and Management Sciences, and Science, Engineering and Technology, the Second Aerotropolis Symposium examined how African airfields can drive regional trade and industrial development.',
      'An aerotropolis cannot be built by engineers or planners alone—it requires aviation lawyers, municipal economists, environmental regulators, and postgraduate researchers aligned around community livelihoods.',
      'Extending connectivity beyond major international hubs to secondary and rural airfields creates cargo, agro-processing, emergency medical, and training corridors across Southern Africa.',
    ],
    pullQuote:
      'An aerotropolis succeeds when legal governance, municipal planning, and rural airfield access evolve together.',
    citations: [
      {
        ref: 'Symposium',
        statute: 'UNISA 2nd Aerotropolis Symposium (Sep 2026)',
        note: 'Joint interdisciplinary forum uniting Law, Economics, and Engineering faculties.',
      },
    ],
  },
  {
    id: 'lanseria-infrastructure-growth',
    slug: 'lanseria-is-growing-but-can-infrastructure-keep-up',
    category: 'Regulatory & SACAA',
    title: 'Lanseria Is Growing, But Can the Infrastructure Keep Up?',
    deck: 'Evaluating Gauteng secondary airport capacity, general aviation hangar expansion, and aerotropolis policy coordination.',
    author: 'Ms. Keke Nzhadzhaba',
    authorRole: 'Business Development & Aviation Strategist',
    publishedDate: 'September 1, 2026',
    readTime: '5 min read',
    image: SITE_ASSETS.lanseriaGrowth,
    imageAlt: 'Aviation infrastructure seminar presentation on regional airport growth',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2026/09/01/lanseria-is-growing-but-can-the-infrastructure-keep-up/',
    paragraphs: [
      'As commercial charter, corporate turboprop, and regional scheduled traffic expand across Gauteng, Lanseria International Airport faces mounting pressure on terminal aprons, hangarage, and surface transport corridors.',
      'Sustaining Lanseria’s dual role as both a bustling general aviation training hub and a commercial regional gateway requires coordinated municipal zoning, air traffic service investment, and transparent airport tariff governance.',
      'Connecting regional airfields into a coherent Gauteng aerotropolis network unlocks freight, MRO, and pilot training employment without stranding secondary operators.',
    ],
    pullQuote:
      'Airport infrastructure expansion must protect general aviation training slots alongside commercial terminal growth.',
    citations: [
      {
        ref: 'Policy 01',
        statute: 'South African White Paper on National Civil Aviation Policy',
        note: 'Framework for secondary airport capacity, general aviation protection, and aerotropolis corridors.',
      },
    ],
  },
  {
    id: 'moot-court-constitution-hill',
    slug: 'african-aviation-law-moot-court-competition',
    category: 'Moot Court & Youth',
    title: 'Flying Jurist Launches African Aviation Law Moot Court Competition for Next-Gen Lawyers',
    deck: 'Developing continental appellate advocacy in aircraft finance, drone regulation, and international carrier liability at Constitution Hill.',
    author: 'Prof. Dr. Angelo Dube',
    authorRole: 'CEO & Aviation Law Specialist',
    publishedDate: 'August 15, 2026',
    readTime: '4 min read',
    image: SITE_ASSETS.mootCourt,
    imageAlt: 'Aeronautical Society of South Africa and CSIR aviation law conference',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2026/08/15/flying-jurist-launches-african-aviation-law-moot-court-competition-to-develop-the-next-generation-of-aviation-lawyers/',
    paragraphs: [
      'Specialized aviation litigation and transactional counsel in Africa has historically been concentrated in a handful of metropolitan practices or outsourced overseas. Addressing that capacity gap requires deliberate investment in law faculties and young practitioners long before they enter chambers.',
      'Convened at Constitution Hill in Johannesburg, the African Aviation Law Moot Court Competition challenges student teams with disputes spanning Cape Town Convention aircraft repossession, unmanned aircraft airspace integration, and Montreal Convention carrier liability.',
      'By placing university advocates before sitting judges, airline general counsel, and SACAA legal officers, the competition builds an enduring continental pipeline of aviation-literate jurists.',
    ],
    pullQuote:
      'Transforming African aviation requires African jurists trained to argue complex treaty and technical disputes on home soil.',
    citations: [
      {
        ref: 'Initiative 01',
        statute: 'African Aviation Law Moot Court Competition',
        note: 'Annual appellate advocacy programme convened at Constitution Hill, Johannesburg.',
      },
    ],
  },
  {
    id: 'sustainable-talent-engine',
    slug: 'africa-doesnt-just-need-more-aviators-it-needs-a-sustainable-talent-engine',
    category: 'Transformation & Talent',
    title: 'Africa Doesn’t Just Need More Aviators – It Needs a Sustainable Talent Engine',
    deck: 'From the AESSA Conference in Stellenbosch: reimagining universities, industry, and sustainable pipelines for African aerospace talent.',
    author: 'Prof. Dr. Angelo Dube',
    authorRole: 'CEO & Distinguished Professor of Aviation Studies',
    publishedDate: 'August 11, 2026',
    readTime: '5 min read',
    image: SITE_ASSETS.magWindTunnel,
    imageAlt: 'Commercial jetliner on runway apron representing continental aviation talent needs',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2026/08/11/africa-doesnt-just-need-more-aviators-it-needs-a-sustainable-talent-engine/',
    paragraphs: [
      'At the Aeronautical Society of South Africa (AESSA) Conference in Stellenbosch, Prof. Angelo Dube challenged industry and universities to move beyond ad-hoc training bursaries toward an integrated talent engine.',
      'Graduating more student pilots without connecting them to multi-crew bridges, maintenance apprenticeship slots, air law research chairs, and carrier absorbability leaves skilled youth stranded.',
      'Sustainable transformation links secondary STEM outreach, university aerospace research, ATO quality assurance, and airline cadetships into a unified continental framework.',
    ],
    pullQuote:
      'Africa does not suffer from a shortage of ambition—it needs an institutional talent engine linking classrooms to cockpits and hangars.',
    citations: [
      {
        ref: 'Keynote',
        statute: 'AESSA Conference · Stellenbosch (Jul 2026)',
        note: 'Keynote address on reimagining university–industry talent pipelines.',
      },
    ],
  },
  {
    id: 'mandela-day-lenono-foundation',
    slug: 'from-inspiration-to-aspiration-flying-jurist-and-lenono-foundation-npc',
    category: 'Moot Court & Youth',
    title: 'From Inspiration to Aspiration: Flying Jurist and Lenono Foundation NPC Mark Nelson Mandela Day at Lanseria',
    deck: 'Investing in Africa’s future aviators at the Axis Aviation Hangar career expo alongside Lanseria International Airport and Saab Grintek Defence.',
    author: 'Flying Jurist & Lenono Foundation',
    authorRole: 'Community & Youth Development',
    publishedDate: 'July 18, 2026',
    readTime: '5 min read',
    image: SITE_ASSETS.mentee,
    imageAlt: 'Aspiring young African aviator in aviation career outreach hangar',
    objectPosition: 'top',
    originalUrl: 'https://flyingjurist.co.za/2026/07/18/from-inspiration-to-aspiration-flying-jurist-and-lenono-foundation-npc-mark-nelson-mandela-day-by-investing-in-africas-future-aviators/',
    paragraphs: [
      'Rather than limiting Nelson Mandela International Day to sixty-seven minutes of symbolic outreach, Flying Jurist and implementation partner Lenono Foundation NPC convened learners inside Axis Aviation Hangar at Lanseria International Airport.',
      'Hosted alongside Lanseria International Airport and Saab Grintek Defence, the career expo introduced high school learners to active pilots, aircraft engineers, radar specialists, and aviation lawyers.',
      'Direct mentorship turns abstract aspiration into concrete subject choices, bursary readiness, and entry into technical aerospace fields.',
    ],
    pullQuote:
      'Madiba’s legacy calls for deliberate, structural creation of opportunities that empower Africa’s next generation of aviators.',
    citations: [
      {
        ref: 'Partner',
        statute: 'Lenono Foundation NPC · lenonofoundation.co.za',
        note: 'Dedicated philanthropic initiative expanding rural and youth access to aerospace education.',
      },
    ],
  },
  {
    id: 'beyond-words-gender-language',
    slug: 'beyond-words-rethinking-gender-and-language-in-aviation',
    category: 'Transformation & Talent',
    title: 'Beyond Words: Rethinking Gender and Language in Aviation',
    deck: 'Examining the shift from “unmanned” to “uncrewed” and why inclusive terminology must translate into tangible structural equity.',
    author: 'Flying Jurist Editorial',
    authorRole: 'Policy & Transformation Desk',
    publishedDate: 'April 28, 2026',
    readTime: '4 min read',
    image: SITE_ASSETS.magAamAfrica,
    imageAlt: 'Uncrewed aircraft operating over Southern African plateau',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2026/04/28/beyond-words-rethinking-gender-and-language-in-aviation/',
    paragraphs: [
      'Global aviation bodies are increasingly shifting terminology from “unmanned aerial systems” toward gender-neutral forms such as “uncrewed” or “remotely piloted aircraft systems.”',
      'While linguistic inclusivity signals evolving industry norms, real progress depends on reforming hiring pipelines, maternity protections in flight operations, and equitable access to command upgrades.',
      'Statutory frameworks and company policies must pair modern terminology with measurable representation across flight decks, maintenance hangars, and boardrooms.',
    ],
    pullQuote:
      'Inclusive aviation language matters most when backed by real access to flight decks, engineering bays, and executive leadership.',
    citations: [
      {
        ref: 'Reg. 01',
        statute: 'ICAO Annex Terminology & SACAR Part 101',
        note: 'Remotely Piloted Aircraft Systems (RPAS) classification standards.',
      },
    ],
  },
  {
    id: 'lesotho-youth-aviation-promise',
    slug: 'between-the-hills-and-the-runway-lesotho-youth',
    category: 'Moot Court & Youth',
    title: 'Between the Hills and the Runway: Reimagining Aviation’s Promise for Lesotho’s Youth',
    deck: 'Community-centred career guidance in Butha-Buthe bringing high-altitude regional aviation pathways to young Southern Africans.',
    author: 'Flying Jurist Outreach Team',
    authorRole: 'Market & Youth Development',
    publishedDate: 'February 20, 2026',
    readTime: '4 min read',
    image: SITE_ASSETS.orionCub,
    imageAlt: 'Training aircraft used in regional pilot outreach across Southern Africa',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2026/02/20/between-the-hills-and-the-runway-reimagining-aviations-promise-for-lesothos-youth/',
    paragraphs: [
      'At 5,300 feet in Butha-Buthe, Lesotho, Flying Jurist hosted capacity-building and aviation career guidance dialogues for rural and peri-urban youth looking beyond mountain barriers toward skies of opportunity.',
      'For landlocked mountain states like Lesotho, aviation is not a luxury—it is essential humanitarian, medical, tourism, and regional economic infrastructure.',
      'Cross-border engagement ensures Southern Africa’s neighbouring states build shared technical training and licensing reciprocity.',
    ],
    pullQuote:
      'Every mountain runway is a reminder that geographic remoteness should never lock young talent out of aviation careers.',
    citations: [
      {
        ref: 'Outreach',
        statute: 'Butha-Buthe Regional Career Dialogue (Feb 2026)',
        note: 'Cross-border youth awareness programme in the Kingdom of Lesotho.',
      },
    ],
  },
  {
    id: 'who-really-gets-to-fly',
    slug: 'who-really-gets-to-fly-gender-power-and-transformation',
    category: 'Transformation & Talent',
    title: 'Who Really Gets to Fly? Gender, Power and the Unfinished Business of Transformation in South African Aviation',
    deck: 'Why women representing 13% of licensed pilots in South Africa signals a structural bottleneck requiring systemic capital and mentorship reform.',
    author: 'Flying Jurist Research Desk',
    authorRole: 'Policy & Sector Analysis',
    publishedDate: 'January 5, 2026',
    readTime: '6 min read',
    image: SITE_ASSETS.hangarPilot,
    imageAlt: 'Commercial pilot beside ZS-registered aircraft in South Africa',
    objectPosition: 'top',
    originalUrl: 'https://flyingjurist.co.za/2026/01/05/who-really-gets-to-fly-gender-power-and-the-unfinished-business-of-transformation-in-south-african-aviation/',
    paragraphs: [
      'SACAA’s Annual Report figures show female licensed pilots creeping from 12% to 13% year-on-year—an incremental shift that masks deep structural hurdles in funding, flight hour progression, and retention.',
      'Transformation cannot be measured solely at private pilot enrolment; it must be tracked through airline ATPL upgrades, chief flying instructor appointments, and aircraft maintenance signatory authority.',
      'Industry funds, operators, and regulators must collaborate on transparent multi-year career bridge programmes.',
    ],
    pullQuote:
      'Incremental 1% annual shifts are too slow for an industry built on precision planning and long-term safety horizons.',
    citations: [
      {
        ref: 'Data 01',
        statute: 'SACAA Annual Report 2024/2025',
        note: 'South African civil aviation licensing demographics across flight crew and engineering.',
      },
    ],
  },
  {
    id: 'general-aviation-accident-spike',
    slug: 'when-the-margin-for-error-shrinks-ga-accidents-sacaa',
    category: 'Safety & Human Factors',
    title: 'When the Margin for Error Shrinks: Reflecting on the Recent Spike in General Aviation Accidents',
    deck: 'Examining flight training culture, risk management, passenger pressure, and SACAA alerts across South African general aviation.',
    author: 'Capt. Sipho Mangesi',
    authorRole: 'Head of Internationalisation & Flight Instructor',
    publishedDate: 'December 17, 2025',
    readTime: '5 min read',
    image: SITE_ASSETS.magTestingFuture,
    imageAlt: 'Aircraft manoeuvres underscoring general aviation flight discipline',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2025/12/17/when-the-margin-for-error-shrinks-reflecting-on-the-recent-spike-in-general-aviation-accidents-that-got-the-sacaa-worried-2/',
    paragraphs: [
      'Following a concerning sequence of fatal general aviation accidents, SACAA urged student pilots, instructors, private owners, and clubs to re-examine pre-flight decision-making and threat-and-error management.',
      'Informal passenger expectations—getting asked to “take friends for a spin”—can subtly nudge low-time pilots into marginal weather, high density-altitude density traps, or unfamiliar strips.',
      'Instilling a non-punitive safety reporting and recurrent proficiency culture across flying clubs saves lives before Airspeed-Altitude-Margin margins evaporate.',
    ],
    pullQuote:
      'True airmanship lies in the quiet discipline to cancel a flight when environmental or human factors narrow your safety margin.',
    citations: [
      {
        ref: 'Safety',
        statute: 'SACAA General Aviation Safety Alert & SACAR Part 91',
        note: 'General operating and flight rules governing non-commercial passenger operations.',
      },
    ],
  },
  {
    id: 'inhlanyelo-hub-drone-masterclass',
    slug: 'inhlanyelo-hubs-drone-masterclass-future-that-works',
    category: 'Regulatory & SACAA',
    title: 'Inhlanyelo Hub’s Drone Masterclass: What the Drone Sector Taught Us About Building a Future That Works',
    deck: 'Inside Midrand’s drone entrepreneurship forum turning Part 101 RPAS operators into scalable African technology businesses.',
    author: 'Flying Jurist Editorial',
    authorRole: 'UAS & Innovation Practice',
    publishedDate: 'December 5, 2025',
    readTime: '4 min read',
    image: SITE_ASSETS.magSurvivalUas,
    imageAlt: 'UAS remote pilot operating a drone ground control station',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2025/12/05/inhlanyelo-hubs-drone-masterclass-what-the-drone-sector-taught-us-about-building-a-future-that-works/',
    paragraphs: [
      'Convened at the Midrand Conference Centre and opened by Prof. Annemarie Davis, the Inhlanyelo Hub Drone Masterclass demonstrated how regulatory clarity unlocks practical drone entrepreneurship across agriculture, mining, inspection, and cargo.',
      'Rather than viewing Part 101 ROC approvals as insurmountable paperwork, successful South African drone startups integrate compliance, insurance, and battery-thermal safety into their core business model.',
    ],
    pullQuote:
      'Regulatory sandboxes and practical RPAS compliance turn drone enthusiasts into bankable African technology builders.',
    citations: [
      {
        ref: 'Reg. 01',
        statute: 'SACAR Part 101 (RPAS)',
        note: 'Governs remote pilot licences (RPL) and RPAS Operating Certificates (ROC).',
      },
    ],
  },
  {
    id: 'rustenburg-career-expo',
    slug: 'taking-aviation-to-the-people-rustenburg-career-expo',
    category: 'Moot Court & Youth',
    title: 'Taking Aviation to the People: Reflections from the Rustenburg Career Expo',
    deck: 'Five days at Bojanala Airfield introducing learners across North West schools to aviation, aerospace, and maritime careers.',
    author: 'Flying Jurist Outreach Team',
    authorRole: 'Market & Youth Development',
    publishedDate: 'October 15, 2025',
    readTime: '4 min read',
    image: SITE_ASSETS.magClearedGreen,
    imageAlt: 'Bojanala Airfield runway opening aviation careers to Rustenburg students',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2025/10/15/taking-aviation-to-the-people-reflections-from-the-rustenburg-career-expo/',
    paragraphs: [
      'Over five days at Bojanala Airfield in Rustenburg, learners from surrounding schools stepped onto an active runway environment for their very first direct encounter with aircraft, cockpit instruments, and maritime–aerospace careers.',
      'Bringing careers to secondary airfields outside major metropolitan cities ensures rural learners see aviation as an attainable engineering, regulatory, and flight pathway.',
    ],
    pullQuote:
      'Stepping onto a live airfield transforms distant curiosity into a tangible, lifelong career horizon.',
    citations: [
      {
        ref: 'Outreach',
        statute: 'Bojanala Airfield Career Expo · Rustenburg',
        note: 'Five-day aviation, aerospace, and maritime education showcase.',
      },
    ],
  },
  {
    id: 'dr-brian-suckling-doctorate',
    slug: 'two-doctorates-and-a-vision-for-safer-skies-dr-brian-suckling',
    category: 'Airspace & Treaties',
    title: 'Two Doctorates and a Vision for Safer Skies: Dr Brian Suckling’s Aviation Law Breakthrough',
    deck: 'Honouring retired airline captain Dr Brian Suckling on earning a second doctorate in Aviation Law at UNISA.',
    author: 'Flying Jurist Editorial',
    authorRole: 'Academic & Advisory Desk',
    publishedDate: 'June 13, 2025',
    readTime: '4 min read',
    image: SITE_ASSETS.heroWidebody,
    imageAlt: 'Commercial flight deck honoring retired airline captain and aviation law scholar Dr Brian Suckling',
    objectPosition: 'center',
    originalUrl: 'https://flyingjurist.co.za/2025/06/13/two-doctorates-and-a-vision-for-safer-skies-dr-brian-sucklings-aviation-law-breakthrough/',
    paragraphs: [
      'Blending decades of airline command experience with legal doctoral research, Dr. Brian Suckling crossed the graduation stage at UNISA in Durban to earn his second PhD—in Aviation Law.',
      'As a member of Flying Jurist’s Board of Expert Advisors, Dr. Suckling exemplifies the union of cockpit operational wisdom and rigorous legal scholarship that strengthens aviation safety across Africa.',
    ],
    pullQuote:
      'Combining airline command hours with doctoral air law scholarship yields safety jurisprudence rooted in cockpit reality.',
    citations: [
      {
        ref: 'Scholar',
        statute: 'UNISA Aviation Law Doctoral Research',
        note: 'Dr. Brian Suckling · Flying Jurist Board of Expert Advisors.',
      },
    ],
  },
];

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
