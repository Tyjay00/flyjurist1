import {
  BriefingArticle,
  ExpertAdvisor,
  IndabaSession,
  IndustryPlatform,
  MagazineIssue,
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
import cockpitEmirates from '../assets/site/cockpit_fly11.jpg';
import magIssueCover from '../assets/site/mag_issue_001_cover.jpg';
import magTestingFuture from '../assets/site/mag_testing-the-future.jpg';
import magProspectsGrowth from '../assets/site/mag_prospects-of-growth.jpg';
import magAamAfrica from '../assets/site/mag_advanced-air-mobility-in-africa.jpg';
import magAamSa from '../assets/site/mag_advanced-air-mobility-south-africa.jpg';
import magClearedGreen from '../assets/site/mag_cleared-for-green-take-off.jpg';
import magSurvivalUas from '../assets/site/mag_survival-or-bright-prospects.jpg';
import magWindTunnel from '../assets/site/mag_wind-tunnel-testing-workforce.jpg';

export const SITE_ASSETS = {
  wordmarkLogo,
  footerLogo,
  heroRunway: introFlight,
  heroWidebody: cockpitEmirates,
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
  magIssueCover,
  magTestingFuture,
  magProspectsGrowth,
  magAamAfrica,
  magAamSa,
  magClearedGreen,
  magSurvivalUas,
  magWindTunnel,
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
    'Through our advisory services, industry platforms and research initiatives, we work with stakeholders to navigate complexity, unlock opportunities and contribute to a more connected, competitive and sustainable African aviation industry.',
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
    { label: 'Academia & Tech Partners', detail: 'Law faculties, research councils, and UAS / safety innovators' },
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
      'High-level industry platforms, strategic partnerships, mentorship programmes, and career exhibitions advancing access and commercial growth.',
    description:
      "We create platforms, partnerships and commercial opportunities that contribute to the growth of Africa's aviation industry. Through our flagship Aviation Indaba, we facilitate high-level dialogue, industry collaboration, knowledge exchange and engagement on policy and investment priorities. Through mentorship programmes and aviation career exhibitions, we promote skills development, expand access to aviation opportunities and support a more inclusive and diverse industry.",
    deliverables: [
      'Flagship Aviation Indaba convening policy, investment & commercial leaders',
      'Mentorship programmes, Hangar Conversations & structured pilot pathways',
      'Aviation career exhibitions expanding access across underserved talent',
      'Cross-border commercial partnerships, fleet advisory & stakeholder alignment',
    ],
    stakeholders: 'Industry Leaders · Investors · Emerging Aviators · Training Bodies',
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
      'We provide aviation data, research and market intelligence to support informed decision-making across the African aviation industry. Through our Future of Aviation in Africa Magazine, Flying Jurist Blog and network of Country Correspondents across the continent, we deliver credible insights into industry developments, emerging trends, market dynamics, investment opportunities and regulatory changes. By translating complex industry developments into accessible and relevant information, we help our clients identify opportunities, understand market dynamics and make informed strategic and commercial decisions.',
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

export const INDUSTRY_PLATFORMS: IndustryPlatform[] = [
  {
    id: 'aviation-indaba',
    index: '01',
    title: 'Aviation Indaba',
    subtitle: 'Flagship Continental Industry Convening',
    description:
      'The Aviation Indaba is a flagship industry platform convening aviation leaders, policymakers, regulators, industry professionals, investors and other stakeholders to engage on the opportunities, challenges and developments shaping the future of aviation in Africa. Through conferences, exhibitions, industry discussions and networking opportunities, the platform facilitates knowledge exchange, strategic partnerships, policy dialogue and commercial collaboration. It provides a space for industry stakeholders to share perspectives, explore emerging opportunities and collectively advance the growth and competitiveness of African aviation.',
    highlights: [
      'Ministerial & civil aviation authority policy roundtables',
      'Aviation investment, fleet finance & commercial collaboration sessions',
      'Industry exhibitions, Hangar Conversations & executive networking',
    ],
    image: SITE_ASSETS.indabaAudience,
    imageAlt: 'Aviation Indaba delegates gathered beside a turboprop aircraft inside the hangar',
    objectPosition: 'center',
  },
  {
    id: 'moot-court',
    index: '02',
    title: 'Aviation Law Moot Court Competition',
    subtitle: 'Educational & Appellate Advocacy Initiative',
    description:
      'The Aviation Law Moot Court Competition is an educational and professional development initiative designed to promote aviation law as a specialised field of legal practice and scholarship. The competition brings together university students to engage with complex aviation law cases, develop legal research and advocacy skills, and gain practical exposure to the legal and regulatory issues shaping the aviation industry. By connecting academia with aviation legal practitioners and industry experts, the initiative seeks to nurture the next generation of aviation lawyers and contribute to the development of aviation legal expertise across Africa.',
    highlights: [
      'Complex appellate disputes spanning air transport, liability & treaties',
      'Direct mentorship connecting law faculties with sitting judges & air law counsel',
      'Building a sovereign continental pipeline of specialised aviation jurists',
    ],
    image: SITE_ASSETS.mootCourt,
    imageAlt: 'Aeronautical Society of South Africa and CSIR aviation law academic collaboration conference',
    objectPosition: 'center',
  },
  {
    id: 'magazine-platform',
    index: '03',
    title: 'Future of Aviation in Africa Magazine',
    subtitle: 'Continental Knowledge & Thought Leadership Publication',
    description:
      'The Future of Aviation in Africa is a knowledge and thought leadership publication exploring the developments, innovations and emerging trends shaping the aviation industry across the continent. The magazine provides accessible, research-informed insights into aviation policy, regulation, technology, investment, infrastructure, sustainability and industry transformation. By bringing together perspectives from academia, industry practitioners, policymakers and aviation enthusiasts, it seeks to stimulate informed discussion, showcase African innovation and deepen understanding of the opportunities and challenges defining the future of aviation in Africa.',
    highlights: [
      'Research-informed essays on policy, regulation, technology & sustainability',
      'Launched at CSIR Knowledge Commons, Pretoria with continental leadership',
      'Accessible analysis connecting academia, policymakers, and practitioners',
    ],
    image: SITE_ASSETS.magIssueCover,
    imageAlt: 'Issue 001 cover of The Future of Aviation in Africa Magazine',
    objectPosition: 'center',
    targetView: 'magazine',
  },
];

export const BRIEFING_ARTICLES: BriefingArticle[] = [
  {
    id: 'cape-town-convention-25',
    slug: 'celebrating-25-years-of-the-cape-town-convention',
    category: 'Airspace & Treaties',
    title: 'Celebrating 25 Years of the Cape Town Convention: Global Aviation Experts Gather in Cape Town',
    deck: 'Marking 25 years (2001–2026) of the Cape Town Convention and Aircraft Protocol at the 2-REG McGill UNISA Conference on international asset-based fleet finance.',
    author: 'Prof. Dr. Angelo Dube',
    authorRole: 'CEO & Aviation Law Specialist',
    publishedDate: 'November 2026',
    readTime: '6 min read',
    featured: true,
    image: SITE_ASSETS.capeTownConvention,
    imageAlt: 'Prof. Dr. Angelo Dube beside the 2-REG McGill Cape Town Convention Conference banner in Cape Town',
    objectPosition: 'top',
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
    id: 'sacaa-annual-report-representation',
    slug: 'state-of-south-african-aviation-sacaa-annual-report',
    category: 'Regulatory & SACAA',
    title: 'The State of South African Aviation: What SACAA’s Annual Report Tells Us About Representation',
    deck: 'Dissecting licensing demographics, oversight findings, and transformation benchmarks across pilots, air traffic controllers, and licensed aircraft engineers.',
    author: 'Ms. Vuyolwethu Musoke',
    authorRole: 'Investigative Scientist & Aviation Law Researcher',
    publishedDate: 'October 2026',
    readTime: '6 min read',
    featured: true,
    image: SITE_ASSETS.sacaaReport,
    imageAlt: 'South African aviation professionals across flight deck, ATC, maintenance, and RPAS operations',
    objectPosition: 'top',
    paragraphs: [
      'Safety governance and sector transformation in South African civil aviation intersect directly in the South African Civil Aviation Authority (SACAA) Annual Report. Behind headline compliance rates lie critical structural indicators on who enters—and remains in—licensed technical aviation careers.',
      'Reviewing active commercial pilot licences, aircraft maintenance engineer ratings, and remotely piloted aircraft system (RPAS) approvals reveals persistent bottlenecks at the hour-building and type-rating transition stages.',
      'Without structured mentorship bridges, accessible career pathways, and transparent Approved Training Organisation (ATO) funding models, early licensing gains fail to translate into senior command and engineering representation.',
      'Flying Jurist’s Market Development and Policy Research teams work closely with industry partners to address this middle-mile attrition gap across Southern Africa.',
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
    id: 'mental-health-flight-deck',
    slug: 'mental-health-in-aviation-alt-academy-safety-meeting',
    category: 'Safety & Human Factors',
    title: 'Mental Health in Aviation: The Human Factor We Cannot Afford to Overlook',
    deck: 'Lessons from Alt Academy’s Safety Meeting on balancing aeromedical fitness standards with confidential psychological support pathways for flight crew.',
    author: 'Capt. Sipho Mangesi',
    authorRole: 'Head of Internationalisation & Flight Instructor',
    publishedDate: 'November 2026',
    readTime: '5 min read',
    featured: true,
    image: SITE_ASSETS.mentalHealth,
    imageAlt: 'Aviation safety meeting and industry roundtable on human factors and mental health',
    objectPosition: 'center',
    paragraphs: [
      'Across global and African aviation corridors, pilot and air traffic controller mental wellbeing has moved from the periphery of human factors briefings to the centre of airworthiness policy. Yet stigma and fear of immediate medical grounding remain the single greatest barrier preventing crew members from seeking timely clinical support.',
      'Under Part 67 medical certification frameworks, designated aviation medical examiners (DAMEs) carry a heavy statutory responsibility to safeguard airspace safety. When regulatory guidance treats transient stress or treatable anxiety identically to disqualifying pathology, aircrew inevitably default to concealment rather than disclosure.',
      'A sustainable Southern African model pairs confidential peer-support programmes—aligned with ICAO Doc 9683 human factors principles—with transparent return-to-duty protocols discussed during Alt Academy’s safety engagement.',
      'Through Flying Jurist’s Data & Intelligence briefings and Aviation Indaba safety panels, we continue advocating for collaborative protocols between SACAA aeromedical panels, airline pilot associations, and flight training organisations.',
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
    id: 'flydubai-fz1073-cockpit',
    slug: 'when-the-cockpit-became-the-threat-flydubai-fz1073',
    category: 'Airspace & Treaties',
    title: 'When the Cockpit Became the Threat: Lessons from the FlyDubai FZ1073 Incident',
    deck: 'Examining flight-deck authority, airline crew risk protocols, and cross-border criminal jurisdiction under Tokyo and Montreal air law frameworks.',
    author: 'Prof. Dr. Angelo Dube',
    authorRole: 'CEO & Aviation Law Specialist',
    publishedDate: 'September 2026',
    readTime: '7 min read',
    image: SITE_ASSETS.flydubaiIncident,
    imageAlt: 'Commercial passenger jet on airport apron with ground response stairs deployed',
    objectPosition: 'center',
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
    id: 'lanseria-infrastructure-growth',
    slug: 'lanseria-is-growing-but-can-infrastructure-keep-up',
    category: 'Regulatory & SACAA',
    title: 'Lanseria Is Growing, But Can the Infrastructure Keep Up?',
    deck: 'Evaluating Gauteng secondary airport capacity, general aviation hangar expansion, and aerotropolis policy coordination.',
    author: 'Ms. Keke Nzhadzhaba',
    authorRole: 'Business Development & Aviation Strategist',
    publishedDate: 'September 2026',
    readTime: '5 min read',
    image: SITE_ASSETS.lanseriaGrowth,
    imageAlt: 'Aviation infrastructure seminar presentation on regional airport growth',
    objectPosition: 'center',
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
    publishedDate: 'August 2026',
    readTime: '4 min read',
    image: SITE_ASSETS.mootCourt,
    imageAlt: 'Aeronautical Society of South Africa and CSIR aviation conference audience',
    objectPosition: 'center',
    paragraphs: [
      'Specialized aviation litigation and transactional counsel in Africa has historically been concentrated in a handful of metropolitan practices or outsourced overseas. Addressing that capacity gap requires deliberate investment in law faculties and young practitioners long before they enter chambers.',
      'Convened in partnership with legal education foundations at Constitution Hill in Johannesburg, the African Aviation Law Moot Court Competition challenges student teams with realistic disputes spanning Cape Town Convention aircraft repossession, unmanned aircraft airspace integration, and Montreal Convention passenger compensation.',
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
];

export const FEATURED_MAGAZINE_ISSUE: MagazineIssue = {
  id: 'issue-001-nov-2026',
  volume: 'Issue 001 · November 2026',
  title: 'The Future of Aviation in Africa',
  subtitle: 'Research, engineering, economics and law shaping African aviation, written for everyone who wants to understand it.',
  releasePeriod: 'Published November 2026',
  officialUrl: 'https://futureofaviationafrica.com/',
  pdfDownloadUrl: 'https://futureofaviationafrica.com/downloads/future-of-aviation-in-africa-issue-001.pdf',
  editorialEmail: 'editor@futureofaviation.com',
  advertsEmail: 'adverts@futureofaviation.com',
  coverImage: SITE_ASSETS.magIssueCover,
  coverAlt: 'Issue 001 cover of The Future of Aviation in Africa Magazine featuring an illuminated jet inside a dark hangar',
  launchImage: SITE_ASSETS.magazineLaunch,
  launchAlt: 'Official launch of The Future of Aviation in Africa Magazine at CSIR Knowledge Commons, Pretoria',
  chiefEditorQuote:
    'Africa’s aviation story is still being written. The Future of Aviation in Africa is founded on the conviction that Africa must not merely consume aviation knowledge, technologies and policies developed elsewhere. It must also contribute to the knowledge that shapes the future of global aviation.',
  editorsNote:
    'Co-published by Aviation Indaba, Flying Jurist, and the Council for Scientific and Industrial Research (CSIR), Issue 001 brings together researchers, engineers, economists, and air law experts across the continent—exploring aviation sandboxes, advanced air mobility, sustainable aviation fuel, unmanned aircraft R&D, wind tunnel engineering, and sector growth.',
  coPublishers: [
    {
      name: 'Aviation Indaba',
      role: 'The annual platform in Johannesburg uniting regulators, airlines, airports, investors, and policymakers.',
      url: 'https://aviationindaba.com/',
    },
    {
      name: 'Flying Jurist',
      role: 'Independent advice on aviation law, economic regulation, and air transport policy.',
      url: 'https://flyingjurist.co.za/',
    },
    {
      name: 'CSIR Aerospace',
      role: 'Aerospace research, development, and testing at the Council for Scientific and Industrial Research.',
      url: 'https://www.csir.co.za/what-we-do/defence-and-security/aerospace',
    },
  ],
  editorialTeam: [
    { name: 'Prof. Dr. Angelo Dube', role: 'Chief Editor · Founder & Chairman, Flying Jurist' },
    { name: 'Kido Makhubo', role: 'Deputy Editor · R&D Engineer, CSIR & Visiting Researcher, DLR' },
    { name: 'Dr. Andile Dube', role: 'Content Manager · Aviation Economist' },
    { name: 'Venus Tam', role: 'Chief Editorial Designer' },
  ],
  articles: [
    {
      number: '01',
      title: 'Chief Editor’s Note',
      author: 'Prof. Dr. Angelo Dube',
      topic: 'Editorial',
      readTime: '2 min read',
      pageRange: 'Editorial',
      excerpt:
        'Prof. Dr. Angelo Dube sets out why the magazine exists: to make African aviation research visible and easy to read, so that the continent helps shape the future of global aviation rather than only consuming ideas developed elsewhere.',
      image: SITE_ASSETS.ceoAngeloDube,
      imageAlt: 'Prof. Dr. Angelo Dube, Chief Editor of The Future of Aviation in Africa',
    },
    {
      number: '02',
      title: 'Foreword: Africa as a Creator and Exporter of Aerospace Technology',
      author: 'Biko Managa',
      topic: 'Editorial',
      readTime: '1 min read',
      pageRange: 'Foreword',
      excerpt:
        'Biko Managa, Head: Aerospace Systems at the CSIR, argues that Africa can become a creator, developer and exporter of aerospace technology through a coordinated ecosystem of government, research institutions, universities, industry and entrepreneurs.',
      image: SITE_ASSETS.magazineLaunch,
      imageAlt: 'CSIR Knowledge Commons launch of Issue 001 in Pretoria',
    },
    {
      number: '03',
      title: 'Testing the Future: Why Africa Needs Aviation Sandboxes',
      author: 'Kido Makhubo',
      topic: 'Policy & Regulation',
      readTime: '4 min read',
      pageRange: 'Feature',
      excerpt:
        'Kido Makhubo argues that Africa needs controlled regulatory sandboxes where aviation ideas can be tested against local needs—connecting airspace testing to everyday journeys, industrial development, and public services.',
      image: SITE_ASSETS.magTestingFuture,
      imageAlt: 'Formation aircraft trailing precision smoke arcs against overcast sky',
    },
    {
      number: '04',
      title: 'Prospects of Growth: For South Africa’s Aviation Sector',
      author: 'Dr. Andile Dube',
      topic: 'Business & Connectivity',
      readTime: '14 min read',
      pageRange: 'Feature',
      excerpt:
        'Dr. Andile Dube examines the forces shaping South African aviation—from tourism and cargo demand to fuel, exchange-rate and airport costs, and market access—considering how policy, infrastructure, and training support resilience.',
      image: SITE_ASSETS.magProspectsGrowth,
      imageAlt: 'Commercial widebody aircraft parked at sunset airport gate',
    },
    {
      number: '05',
      title: 'Advanced Air Mobility in Africa: From Drone Corridors to Scalable Air Mobility',
      author: 'Dr. William Kiema, PhD',
      topic: 'Innovation & Research',
      readTime: '4 min read',
      pageRange: 'Feature',
      excerpt:
        'Dr. William Kiema explores how African aviation can move from practical drone corridors towards wider advanced air mobility, arguing for a phased “crawl, walk, run” approach grounded in useful services and public confidence.',
      image: SITE_ASSETS.magAamAfrica,
      imageAlt: 'Unmanned quadcopter drone flying over sunlit African plateau at dawn',
    },
    {
      number: '06',
      title: 'Advanced Air Mobility: South Africa’s Opportunity to Lead Africa’s Next Aviation Revolution',
      author: 'Adrian Niken',
      topic: 'Innovation & Research',
      readTime: '3 min read',
      pageRange: 'Brief',
      excerpt:
        'Adrian Niken presents advanced air mobility as a coordinated national endeavour linking technology with regulation, infrastructure, skills, and investment along a five-phase path from research towards operational services.',
      image: SITE_ASSETS.magAamSa,
      imageAlt: 'Tactical jet aircraft flying in precision echelon formation',
    },
    {
      number: '07',
      title: 'Cleared for Green Take-Off: Africa’s Sustainable Aviation Fuel Journey Through the Kenyan Lens',
      author: 'Irene Maithya',
      topic: 'Sustainability',
      readTime: '4 min read',
      pageRange: 'Feature',
      excerpt:
        'Irene Maithya examines Africa’s sustainable aviation fuel (SAF) ambitions through the Kenyan experience, linking cleaner flight with agriculture, investment, and industrial development safeguards.',
      image: SITE_ASSETS.magClearedGreen,
      imageAlt: 'Runway 28 threshold and centreline extending toward the horizon at sunrise',
    },
    {
      number: '08',
      title: 'Survival or Bright Prospects? Unmanned Aircraft Research and Development in South Africa',
      author: 'Kevin Jamison',
      topic: 'Innovation & Research',
      readTime: '5 min read',
      pageRange: 'Feature',
      excerpt:
        'Kevin Jamison considers what it would take to sustain and expand South Africa’s unmanned aircraft R&D, making a case for coordinated support across research, practical testing, local industry, and specialist skills.',
      image: SITE_ASSETS.magSurvivalUas,
      imageAlt: 'Remote pilot holding UAS ground control station against golden sunset',
    },
    {
      number: '09',
      title: 'Wind Tunnel Testing Workforce',
      author: 'Tiisetso Ramolobe & Sarah Dikgale',
      topic: 'People & Skills',
      readTime: '5 min read',
      pageRange: 'Feature',
      excerpt:
        'Tiisetso Ramolobe and Sarah Dikgale introduce the specialised roles behind aerodynamic wind tunnel testing—from test and balance engineers to model designers—and why mentorship sustains this national capability.',
      image: SITE_ASSETS.magWindTunnel,
      imageAlt: 'Head-on symmetrical view of commercial narrowbody jet on runway apron',
    },
  ],
};

export const INDABA_SESSIONS: IndabaSession[] = [
  {
    id: 'indaba-01',
    time: '08:30 – 10:00',
    track: 'Policy & Regulation',
    title: 'Keynote Forum: Harmonising SACAA Oversight, SAATM & Continental Airspace Sovereignty',
    speakers: 'Prof. Dr. Angelo Dube · Civil Aviation Regulators · Ministry Representatives',
    venue: 'Main Plenary Hall, Johannesburg',
    summary:
      'Opening ministerial and regulatory dialogue examining statutory alignment, air service licensing reform, and cross-border operator reciprocity.',
  },
  {
    id: 'indaba-02',
    time: '10:30 – 12:00',
    track: 'Finance & Fleet',
    title: 'Investment Priorities, Cape Town Convention & Capital Mobilisation for African Carriers',
    speakers: 'Ms. Keke Nzhadzhaba · 2-REG & Aviation Financiers · Fleet Advisors',
    venue: 'Plenary Hall B',
    summary:
      'Practical structuring of aircraft leases, IDERA predictability, and institutional investment frameworks for regional and scheduled operators.',
  },
  {
    id: 'indaba-03',
    time: '13:30 – 15:00',
    track: 'Safety & 4IR',
    title: 'UAS Integration, Human Factors & Next-Generation Aviation Logistics',
    speakers: 'Capt. Sipho Mangesi · Ms. Vuyolwethu Musoke · ATO Heads',
    venue: 'Hangar Seminar Apron & Main Hall',
    summary:
      'Addressing unmanned aircraft systems regulation, confidential crew wellbeing pathways, and sustainable operational safety.',
  },
  {
    id: 'indaba-04',
    time: '15:30 – 17:15',
    track: 'Moot Court',
    title: 'Aviation Law Moot Court Competition Showcase & Career Exhibition',
    speakers: 'University Finalists · Board of Expert Advisors',
    venue: 'Advocacy Chamber & Exhibition Concourse',
    summary:
      'Live appellate argument on international aviation law paired with career exhibitions connecting students with industry leaders.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'prof-angelo-dube',
    name: 'Prof. Dr. Angelo Dube',
    role: 'Chief Executive Officer',
    credentials: 'LLD · Legal Scholar · Qualified Fixed-Wing Pilot',
    bio: 'A distinguished legal scholar, qualified fixed-wing pilot, and aviation law expert, Prof. Dube leads Flying Jurist with deep experience in academia, international air law, and aviation policy development. He champions aviation as a catalytic driver of African regional integration, convenes the Aviation Indaba, and founded the Aviation Law Moot Court Competition.',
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
