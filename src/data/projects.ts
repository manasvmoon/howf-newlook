export type ProjectKind = 'flagship' | 'prototype';

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  clientLabel: string;
  industry: string;
  kind: ProjectKind;
  headline: string;
  shortDesc: string;
  image: string;
  liveUrl: string;
  location: string;
  scope: string[];
  problem: string;
  approach: string;
  highlights: string[];
  deliverables: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'vantage',
    number: '01',
    title: 'Vantage',
    clientLabel: 'Vantage Private Residences',
    industry: 'Luxury Real Estate',
    kind: 'flagship',
    headline: 'A digital property showroom built for private viewing inquiries.',
    shortDesc:
      'Editorial property showcase allowing prospective buyers to explore residences, floor details, and availability before booking a private viewing.',
    image: 'https://www.houseofworkflow.com/portfolio/vantage.webp',
    liveUrl: 'https://vantage-estate-explorer.vercel.app/',
    location: 'Dubai',
    scope: ['Web Design & Architecture', 'Interactive Unit Explorer', 'Private Viewing Flow'],
    problem:
      'High-value real estate buyers often face cluttered PDF brochures and sluggish portals that fail to communicate architectural quality or make comparing residences simple.',
    approach:
      'We structured a calm, editorial residence explorer with clear visual hierarchy, intuitive unit comparison, and a direct path to request a private viewing.',
    highlights: [
      'Clean residence browsing organized by unit type and availability status',
      'Focused editorial photography paired with restrained typography',
      'Low-friction private viewing inquiry flow built for mobile and desktop',
    ],
    deliverables: [
      'Custom responsive residence showroom',
      'Structured unit exploration interface',
      'Direct viewing booking flow',
    ],
  },
  {
    slug: 'solara',
    number: '02',
    title: 'Solara',
    clientLabel: 'Solara Sanctuary Resort',
    industry: 'Luxury Hospitality',
    kind: 'flagship',
    headline: 'An experiential resort destination guiding guests from inspiration to booking.',
    shortDesc:
      'Atmospheric sanctuary website designed around calm pacing, stay rituals, and straightforward reservation discovery.',
    image: 'https://www.houseofworkflow.com/portfolio/solara.webp',
    liveUrl: 'https://solara-sanctuary-explorer.vercel.app/',
    location: 'Indian Ocean',
    scope: ['Experience Design', 'Responsive Web Build', 'Booking Journey UX'],
    problem:
      'Generic hotel templates flatten the atmosphere of a private resort and bury room choices behind confusing date pickers.',
    approach:
      'We designed a spacious, visual-led journey that introduces the sanctuary, experiences, and stays clearly while keeping reservation CTAs accessible without feeling pushy.',
    highlights: [
      'Full-bleed visual storytelling balanced with crisp readable metadata',
      'Curated stay and ritual exploration without menu overload',
      'Streamlined inquiry and booking entry points across desktop and mobile',
    ],
    deliverables: [
      'Custom editorial hospitality website',
      'Interactive sanctuary & room explorer',
      'Mobile-first navigation & reservation flow',
    ],
  },
  {
    slug: 'lumiere',
    number: '03',
    title: 'Lumière',
    clientLabel: 'Lumière Artisanal Candles & Fragrance',
    industry: 'D2C & E-Commerce',
    kind: 'flagship',
    headline: 'A tactile gifting and fragrance storefront designed around craft.',
    shortDesc:
      'Minimal product presentation and gifting flow tailored for artisanal fragrance and boutique home goods.',
    image: 'https://www.houseofworkflow.com/portfolio/lumiere.webp',
    liveUrl: 'https://aura-glow-lime.vercel.app/',
    location: 'Global Online',
    scope: ['Brand Web Experience', 'Product Showcase UX', 'Gifting Flow'],
    problem:
      'Standard e-commerce themes crowd artisanal products with discount banners, hurting perceived quality and gifting appeal.',
    approach:
      'We stripped back clutter in favor of breathing room, scent storytelling, clean product cards, and a calm browsing path from discovery to checkout.',
    highlights: [
      'Editorial product grids prioritizing photography and fragrance notes',
      'Thoughtful gifting presentation suited to boutique D2C buyers',
      'Fast, clean mobile shopping experience',
    ],
    deliverables: [
      'Custom boutique storefront design',
      'Product detail & scent discovery layouts',
      'Responsive shopping & gifting UX',
    ],
  },
  {
    slug: 'kadco',
    number: '04',
    title: 'Kadco',
    clientLabel: 'Kadco Private Limited',
    industry: 'B2B Commodity Trading',
    kind: 'flagship',
    headline: 'Global commodity trade presented with clarity, verification, and structure.',
    shortDesc:
      'Authoritative B2B trading platform showcasing product categories, trade verification, and direct commercial inquiry.',
    image: 'https://www.houseofworkflow.com/portfolio/kadco.webp',
    liveUrl: 'https://kadco-global-commodities.vercel.app/',
    location: 'Global B2B',
    scope: ['Information Architecture', 'B2B Web Engineering', 'Inquiry Routing'],
    problem:
      'Industrial and commodity trading websites often look dated or opaque, making it difficult for international buyers to trust logistics capability or initiate trade discussions.',
    approach:
      'We built a grounded, structured B2B web presence emphasizing supply reliability, clear product categories, trade workflow transparency, and direct inquiry.',
    highlights: [
      'Clean commodity catalog structured for rapid commercial scanning',
      'Trust-first presentation of trade execution and compliance stages',
      'Clear inquiry pathways for institutional buyers and partners',
    ],
    deliverables: [
      'Custom B2B corporate web platform',
      'Structured product & trade flow pages',
      'Direct commercial inquiry workflow',
    ],
  },
  {
    slug: 'pestra',
    number: '05',
    title: 'Pestra',
    clientLabel: 'Pestra Pest Control & Protection',
    industry: 'Home & Commercial Services',
    kind: 'prototype',
    headline: 'Local service UX engineered around safety, clarity, and fast booking.',
    shortDesc:
      'Practical service-business concept showing how clear treatments, local coverage, and simple booking turn urgent searches into scheduled visits.',
    image: 'https://www.houseofworkflow.com/portfolio/pestra.webp',
    liveUrl: 'https://pestra-pest-control.vercel.app/',
    location: 'Pune, Maharashtra',
    scope: ['Concept Prototype', 'Local Service UX', 'Inspection Request Flow'],
    problem:
      'Most local service sites overwhelm worried homeowners with cluttered stock graphics and unclear service scopes.',
    approach:
      'A direct, trust-led layout separating residential and commercial treatments, explaining safety steps plainly, and placing inspection booking within immediate reach.',
    highlights: [
      'Clear separation between home and commercial protection plans',
      'Plain-language treatment process to reassure families and businesses',
      'Accessible local service call-to-action on mobile viewports',
    ],
    deliverables: [
      'Interactive concept website',
      'Residential & commercial service structure',
      'Inspection inquiry flow prototype',
    ],
  },
  {
    slug: 'pune-property-investor',
    number: '06',
    title: 'Pune Property Investor',
    clientLabel: 'Kharadi Flagship Concept',
    industry: 'Real Estate Advisory',
    kind: 'prototype',
    headline: 'Advisory-led property discovery tailored for serious investors.',
    shortDesc:
      'Structured real estate advisory concept focusing on neighborhood context, investment clarity, and consultation booking.',
    image: 'https://www.houseofworkflow.com/portfolio/pune-property.webp',
    liveUrl: 'https://pune-property-investor.vercel.app/',
    location: 'Kharadi, Pune',
    scope: ['Concept Prototype', 'Editorial Layout', 'Consultation UX'],
    problem:
      'Property investors struggle to separate credible local advisory from loud listing aggregators.',
    approach:
      'Replaced noisy listing grids with structured micro-market framing, clear advisory positioning, and a calm consultation entry point.',
    highlights: [
      'Focused neighborhood and investment-criteria framing',
      'Clean typography built for high-consideration decisions',
      'Simple consultation request flow',
    ],
    deliverables: [
      'Interactive advisory concept site',
      'Market context & property highlight sections',
      'Consultation booking prototype',
    ],
  },
  {
    slug: 'arven',
    number: '07',
    title: 'Arvén & Co.',
    clientLabel: 'Chartered Accountants & Advisors',
    industry: 'Corporate Finance & Advisory',
    kind: 'prototype',
    headline: 'Restrained digital presence for a modern advisory practice.',
    shortDesc:
      'Calm, authoritative website concept designed for chartered accountants, tax advisors, and financial consultants.',
    image: 'https://www.houseofworkflow.com/portfolio/arven.webp',
    liveUrl: 'https://arven-ca-firm-website.vercel.app/',
    location: 'Pune, Maharashtra',
    scope: ['Concept Prototype', 'Professional Services UX', 'Practice Architecture'],
    problem:
      'Financial advisory firms often rely on outdated brochure websites that undersell their precision and modern client service.',
    approach:
      'A disciplined, low-noise editorial architecture putting practice areas, process clarity, and consultation trust front and center.',
    highlights: [
      'Structured service breakdown across audit, tax, and advisory',
      'Restrained palette communicating composure and rigor',
      'Clear consultation journey for business owners',
    ],
    deliverables: [
      'Interactive firm website prototype',
      'Practice area hierarchy',
      'Direct consultation request flow',
    ],
  },
  {
    slug: 'advocate-arjun-deshmukh',
    number: '08',
    title: 'Adv. Arjun Deshmukh',
    clientLabel: 'Legal Practice & Litigation Concept',
    industry: 'Legal Practice',
    kind: 'prototype',
    headline: 'Formal, clear legal practice profile built for client confidence.',
    shortDesc:
      'Restrained attorney profile concept organizing practice areas, litigation approach, and consultation requests with dignity.',
    image: 'https://www.houseofworkflow.com/portfolio/advocate.webp',
    liveUrl: 'https://advocate-profile-website.vercel.app/',
    location: 'Pune, Maharashtra',
    scope: ['Concept Prototype', 'Editorial Typography', 'Consultation Flow'],
    problem:
      'Legal websites often feel either intimidatingly dense or uncomfortably promotional.',
    approach:
      'Designed an understated editorial profile emphasizing practice clarity, straightforward language, and dignified consultation booking.',
    highlights: [
      'Calm serif-paired hierarchy tailored to legal credibility',
      'Scannable practice area summaries without legalese clutter',
      'Clear office details and appointment pathway',
    ],
    deliverables: [
      'Interactive legal profile prototype',
      'Practice area & counsel overview',
      'Consultation inquiry layout',
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.kind === 'flagship');
export const PROTOTYPE_PROJECTS = PROJECTS.filter((p) => p.kind === 'prototype');
