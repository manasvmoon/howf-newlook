export const SITE = {
  name: 'House of Workflow',
  shortName: 'HOWF',
  tagline: 'Systems behind efficient businesses.',
  description:
    'We design and build custom websites, internal software, and AI automations that remove repetitive work and run reliably behind the scenes.',
  logo: 'https://www.houseofworkflow.com/logo.webp',
  email: 'hello@houseofworkflow.com',
  location: 'Pune, Maharashtra, India',
  calEmbedUrl:
    'https://cal.com/jay-mahajan-euwk62/j?embed=true&layout=month_view&theme=light',
  calBookingUrl: 'https://cal.com/jay-mahajan-euwk62?redirect=false',
  socials: {
    linkedin: 'https://www.linkedin.com/in/mahajan-jay/',
    x: 'https://x.com/houseofworkflow',
    instagram: 'https://www.instagram.com/houseofworkflow',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Process', to: '/process' },
  { label: 'About', to: '/about' },
  { label: 'Notes', to: '/notes' },
] as const;

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin: string;
  portraitMode?: 'cutout' | 'photo';
}

export const TEAM: TeamMember[] = [
  {
    name: 'Jay Mahajan',
    role: 'CEO & Engineer',
    bio: 'Leads systems architecture, client discovery, and product engineering — turning messy operations into reliable software.',
    image: 'https://www.houseofworkflow.com/founder.webp',
    linkedin: 'https://www.linkedin.com/in/mahajan-jay/',
    portraitMode: 'cutout',
  },
  {
    name: 'Onkar Chougule',
    role: 'Founding Engineer',
    bio: 'Builds production automation pipelines, integrations, and resilient full-stack applications designed to be owned and maintained.',
    image: 'https://www.houseofworkflow.com/onkar.webp',
    linkedin: 'https://www.linkedin.com/in/onkar-chougule-oc-dev/',
    portraitMode: 'photo',
  },
  {
    name: 'Manas Moon',
    role: 'Content Engineer',
    bio: 'Connects systems with clear communication — shaping documentation, messaging, and user-facing workflows that teams actually adopt.',
    image: 'https://www.houseofworkflow.com/manas.webp?v=2',
    linkedin: 'https://www.linkedin.com/in/manasvmoon/',
    portraitMode: 'photo',
  },
];

export interface PricingTier {
  label: string;
  price: string;
  cadence: string;
  summary: string;
  includes: string[];
  featured?: boolean;
}

export const STARTING_PRICING: PricingTier[] = [
  {
    label: 'Websites',
    price: '₹12,000',
    cadence: 'starting from · one-time',
    summary: 'Custom-designed, responsive websites built for clarity, speed, and lead capture.',
    includes: [
      'Discovery and page architecture',
      'Custom responsive build (no templates)',
      'Lead forms and direct booking setup',
      'Typically delivered in 2–4 weeks',
    ],
  },
  {
    label: 'Web + Automation Bundle',
    price: '₹22,000',
    cadence: 'starting from · one-time',
    summary: 'A conversion-ready site connected directly to automated lead routing and follow-up.',
    includes: [
      'Custom website + intake workflows',
      'Automated CRM entry and notifications',
      'Human handoff & exception logging',
      'Scoped transparently before kickoff',
    ],
    featured: true,
  },
  {
    label: 'Automation Builds',
    price: '₹15,000',
    cadence: 'starting from · + ₹2,000/mo care',
    summary: 'Targeted workflow automations that replace repetitive handoffs across your tools.',
    includes: [
      'Process mapping & integration build',
      'Logged, replayable workflow runs',
      'Confidence routing to human review',
      'Optional ongoing monitoring & tuning',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How quickly do you start?',
    answer:
      'Discovery begins within one week of a signed engagement. First production workflows typically go live within 4–6 weeks after that, and custom websites ship in 2–4 weeks.',
  },
  {
    question: 'What does an engagement cost?',
    answer:
      'Website projects start from ₹12,000. Automation builds start from ₹15,000 one-time with optional maintenance from ₹2,000/month. Combined web and automation bundles start from ₹22,000. We scope every project before quoting — no guesswork.',
  },
  {
    question: 'Do you work with our existing team and engineers?',
    answer:
      'Yes. We build on your existing stack wherever practical, document every decision, and hand over systems your team can understand and maintain. We are not a black box.',
  },
  {
    question: 'What happens if an automation gets something wrong?',
    answer:
      'Uncertain cases route automatically to a human via confidence thresholds. Every run is logged and replayable, and deterministic rules handle critical steps before any AI model touches data.',
  },
  {
    question: 'Which industries do you work in?',
    answer:
      'We build systems across real estate, hospitality, D2C & retail, healthcare, finance & accounting, legal, logistics, manufacturing, SaaS, education, recruitment, marketing, media, and agency operations.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'How fast will I hear back?',
    answer:
      'Within one business day. A founder or engineer — not a sales rep — responds with either a discovery call slot or a few focused clarifying questions.',
  },
  {
    question: 'What should I prepare before the call?',
    answer:
      'A rough sense of the workflow or website bottleneck you want to fix, and who handles it today. Exact numbers help, though you do not need them — mapping that is what the diagnostic is for.',
  },
  {
    question: 'Do you sign NDAs before discovery?',
    answer:
      'Yes. If your process involves sensitive operational or client data, send your standard NDA or let us know and we will share ours before we dive into details.',
  },
  {
    question: 'Is there a strict minimum engagement size?',
    answer:
      'Projects start from ₹12,000 for custom websites and ₹15,000 for focused automation builds. If a smaller fix makes more sense than a custom build, we will tell you honestly on the call.',
  },
];

export const INDUSTRIES = [
  'Real Estate',
  'Hospitality',
  'D2C & Retail',
  'Healthcare',
  'Finance & Accounting',
  'Legal Practice',
  'Logistics & Supply Chain',
  'Manufacturing',
  'Technology & SaaS',
  'Education & EdTech',
  'HR & Recruitment',
  'Marketing & Agencies',
  'Media & Publishing',
  'Home & Commercial Services',
] as const;

export const DEMO_INTEGRATIONS = [
  { name: 'Calendly', src: 'https://www.houseofworkflow.com/assets/landing/logos/logo-calendly.png' },
  { name: 'HubSpot', src: 'https://www.houseofworkflow.com/assets/landing/logos/logo-hubspot.png' },
  { name: 'Notion', src: 'https://www.houseofworkflow.com/assets/landing/logos/logo-notion.png' },
  { name: 'Shopify', src: 'https://www.houseofworkflow.com/assets/landing/logos/logo-shopify.png' },
  { name: 'Google Cloud', src: 'https://www.houseofworkflow.com/assets/landing/logos/logo-googlecloud.png' },
  { name: 'Slack', src: 'https://www.houseofworkflow.com/assets/landing/logos/logo-slack.png' },
] as const;
