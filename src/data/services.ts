export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  outcome: string;
  slugs: string[];
}

export interface ServiceItem {
  slug: string;
  number: string;
  pillar: string;
  title: string;
  tagline: string;
  shortDesc: string;
  overview: string;
  problemSolved: string;
  whoFor: string;
  timeline: string;
  pricingNote: string;
  stack: string[];
  pillars: {
    title: string;
    detail: string;
  }[];
  deliverables: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'interfaces',
    number: '01',
    title: 'Web & Custom Software',
    summary: 'Fast websites, internal portals, and tailored web applications built from scratch around how your business actually sells and operates.',
    outcome: 'Clearer positioning, faster lead capture, and tools your team enjoys using.',
    slugs: ['web-development', 'custom-software', 'saas-development'],
  },
  {
    id: 'automation',
    number: '02',
    title: 'Workflow & AI Automation',
    summary: 'End-to-end process automation and tightly scoped AI agents that eliminate repetitive handoffs while keeping humans in control of edge cases.',
    outcome: 'Less manual busywork, fewer dropped steps, and logged, replayable runs.',
    slugs: ['business-process-automation', 'ai-agents'],
  },
  {
    id: 'revenue',
    number: '03',
    title: 'Revenue & Operating Systems',
    summary: 'Clean CRM architectures and automated go-to-market pipelines so leads, follow-ups, and reporting stop living inside messy spreadsheets.',
    outcome: 'A single dependable source of truth from first inquiry to closed deal.',
    slugs: ['crm-engineering', 'gtm-engineering'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'web-development',
    number: '01',
    pillar: 'Web & Custom Software',
    title: 'Web Development',
    tagline: 'Custom sites engineered to convert, not decorate.',
    shortDesc: 'Responsive, fast, bespoke websites built without bloated templates — wired directly to lead capture and booking.',
    overview:
      'Your website should make your business easier to understand, easier to trust, and easier to choose. We design and engineer custom web experiences tailored to your real offering, connected directly to forms, calendars, and CRM routing.',
    problemSolved:
      'Slow, template-looking websites that confuse visitors, bury the primary action, and drop inquiries into an unmonitored inbox.',
    whoFor: 'Service businesses, B2B teams, founders, and growing brands ready to replace an outdated or underperforming site.',
    timeline: '2–4 weeks from kickoff to launch',
    pricingNote: 'Fixed scope starting from ₹12,000',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite / Next.js', 'Cal.com / Form Routing'],
    pillars: [
      {
        title: 'Clarity & Information Architecture',
        detail: 'Restructured pages, sharp hierarchy, and concise copy so a first-time visitor knows what you do within seconds.',
      },
      {
        title: 'Custom Responsive Engineering',
        detail: 'Accessible, mobile-first code with deliberate typography, clean motion, and zero template bloat.',
      },
      {
        title: 'Zero-Friction Lead Capture',
        detail: 'Direct booking embeds, clean intake forms, instant notifications, and structured handoff into your CRM or email.',
      },
      {
        title: 'Performance & Ownership',
        detail: 'Clean repository handover, SEO fundamentals, fast load times, and no proprietary page-builder lock-in.',
      },
    ],
    deliverables: [
      'Complete UX & page architecture',
      'Custom responsive frontend build',
      'Lead form & calendar integration',
      'SEO meta setup & performance pass',
      'Full code ownership & launch support',
    ],
  },
  {
    slug: 'custom-software',
    number: '02',
    pillar: 'Web & Custom Software',
    title: 'Custom Software',
    tagline: 'Built for how your team actually works.',
    shortDesc: 'Internal tools, client portals, and operational dashboards when spreadsheets and off-the-shelf apps stop fitting.',
    overview:
      'When your team spends hours gluing five tools together with exports and manual copy-paste, custom internal software pays for itself quickly. We build focused, maintainable applications around your exact rules.',
    problemSolved:
      'Fragile spreadsheets, awkward SaaS workarounds, and manual approvals slowing down day-to-day delivery.',
    whoFor: 'Operations teams, agencies, distributors, and growing companies outgrowing spreadsheets.',
    timeline: '4–10 weeks depending on scope',
    pricingNote: 'Scoped as a fixed milestone build',
    stack: ['TypeScript', 'React', 'Node.js', 'Postgres / Supabase', 'REST & Webhook APIs'],
    pillars: [
      {
        title: 'Workflow-First Data Modeling',
        detail: 'Databases and permissions mapped directly to how approvals, orders, and records actually move through your business.',
      },
      {
        title: 'Role-Based Interfaces',
        detail: 'Clean dashboards for staff, managers, and clients — showing each person only the actions they need.',
      },
      {
        title: 'Integration Layer',
        detail: 'Two-way sync with email, accounting, CRMs, payment gateways, and existing internal databases.',
      },
      {
        title: 'Maintainable Handoff',
        detail: 'Documented codebase, clear environment setup, and straightforward deployment your team can own.',
      },
    ],
    deliverables: [
      'Technical architecture specification',
      'Database schema & role permissions',
      'Internal or client-facing web app',
      'API integrations & audit logging',
      'Documentation & team walkthrough',
    ],
  },
  {
    slug: 'saas-development',
    number: '03',
    pillar: 'Web & Custom Software',
    title: 'SaaS Development',
    tagline: 'From clear product idea to paying cohort.',
    shortDesc: 'Focused MVPs and production SaaS apps with authentication, billing, multi-tenant architecture, and crisp UI.',
    overview:
      'We help founders move from concept to reliable software without over-engineering phase one. Every feature is scoped around the core workflow users will actually pay to repeat.',
    problemSolved:
      'Over-built prototypes that never launch, or fragile no-code apps that break the moment real customers onboard.',
    whoFor: 'Founders and domain experts turning a repeatable operational workflow into a software product.',
    timeline: '6–12 weeks for production v1',
    pricingNote: 'Phased fixed-scope milestones',
    stack: ['React', 'TypeScript', 'Postgres / Supabase', 'Auth & RBAC', 'Stripe / Razorpay'],
    pillars: [
      {
        title: 'Scoped MVP Definition',
        detail: 'Cut filler features early so v1 validates real usage and gets into customer hands fast.',
      },
      {
        title: 'Multi-Tenant Core',
        detail: 'Workspaces, user roles, secure data isolation, and clean onboarding flows built right from day one.',
      },
      {
        title: 'Billing & Lifecycle Hooks',
        detail: 'Subscriptions, invoices, usage limits, and transactional emails wired cleanly into product state.',
      },
      {
        title: 'Foundation Ready to Iterate',
        detail: 'Clean component library and typed API layer so future features ship fast instead of piling up debt.',
      },
    ],
    deliverables: [
      'Product scope & system architecture',
      'Auth, workspaces & role management',
      'Core workflow UI & API backend',
      'Payment integration & onboarding',
      'Production deployment & handover',
    ],
  },
  {
    slug: 'business-process-automation',
    number: '04',
    pillar: 'Workflow & AI Automation',
    title: 'Business Process Automation',
    tagline: 'Operating systems, not fragile point fixes.',
    shortDesc: 'Automated workflows across email, CRMs, spreadsheets, invoicing, and internal notifications — with audit trails and safe fallbacks.',
    overview:
      'Most repetitive operational work follows clear triggers, rules, and handoffs. We map what happens today, simplify unnecessary steps, and automate the reliable path so work keeps moving without chasing people.',
    problemSolved:
      'Leads waiting for manual replies, invoices delayed between teams, status updates copied between tabs, and dropped handoffs.',
    whoFor: 'Founders and ops leads tired of acting as the human router between disconnected apps.',
    timeline: '2–6 weeks for first production workflows',
    pricingNote: 'Starting from ₹15,000 + optional ₹2,000/mo care',
    stack: ['n8n', 'TypeScript / Node.js', 'Webhooks', 'Postgres', 'OpenAI API', 'Slack / Email / CRM'],
    pillars: [
      {
        title: 'Process Audit Before Build',
        detail: 'We strip out redundant manual steps before automating so you never pay to automate a broken process.',
      },
      {
        title: 'Deterministic Rules First',
        detail: 'Exact routing, validation, and data formatting run in predictable code — reserving AI only where language judgment is needed.',
      },
      {
        title: 'Shadow Mode & Validation',
        detail: 'New workflows run alongside your existing process first so edge cases surface safely before full cutover.',
      },
      {
        title: 'Logging & Exception Alerts',
        detail: 'Every run is recorded, failed jobs retry cleanly, and unusual cases route straight to a human with full context.',
      },
    ],
    deliverables: [
      'Current-state workflow map',
      'Automated pipelines & error handling',
      'Human-in-the-loop review alerts',
      'Run logs & monitoring dashboard',
      'Runbook for your internal team',
    ],
  },
  {
    slug: 'ai-agents',
    number: '05',
    pillar: 'Workflow & AI Automation',
    title: 'AI Agents',
    tagline: 'Scoped autonomy, permissioned and audited.',
    shortDesc: 'Task-specific voice, chat, and triage agents built with clear guardrails, confidence routing, and full action logs.',
    overview:
      'AI agents work best when they have a narrow job, explicit permissions, and a clear path to hand off to a person. We build practical agents for intake, qualification, support triage, and document processing — never unconstrained chatbots.',
    problemSolved:
      'Missed inbound calls, slow first responses, repetitive FAQ tickets, and unstructured emails piling up in shared inboxes.',
    whoFor: 'Sales, support, and operations teams handling high-volume repetitive inquiries or document sorting.',
    timeline: '4 weeks to pilot · phased hardening after',
    pricingNote: 'Scoped after workflow diagnostic',
    stack: ['OpenAI / Anthropic APIs', 'n8n', 'Structured Tool Calls', 'Voice / Telephony APIs', 'Audit Logs'],
    pillars: [
      {
        title: 'Explicit Permissions',
        detail: 'Agents only read and update the exact records their task requires — no blank-check access to production systems.',
      },
      {
        title: 'Confidence Thresholds',
        detail: 'Whenever context is ambiguous or high-stakes, the agent pauses and routes the case directly to your team.',
      },
      {
        title: 'Grounded Context',
        detail: 'Responses stay anchored to your approved docs, pricing rules, and live calendar/CRM state rather than guessing.',
      },
      {
        title: 'Replayable Audit Trail',
        detail: 'Every prompt, tool call, and action taken is logged so your team can inspect decisions and tune accuracy over time.',
      },
    ],
    deliverables: [
      'Agent scope & guardrail specification',
      'Knowledge grounding & tool integrations',
      'Human escalation & fallback routing',
      'Evaluation test cases & audit logging',
      'Live pilot rollout & tuning',
    ],
  },
  {
    slug: 'crm-engineering',
    number: '06',
    pillar: 'Revenue & Operating Systems',
    title: 'CRM Engineering',
    tagline: 'A revenue system your team actually keeps updated.',
    shortDesc: 'Clean pipeline design, automatic data capture, deduplication, and reporting inside HubSpot, custom CRMs, or Notion.',
    overview:
      'CRM adoption fails when reps are forced to type the same facts into six fields after every call. We engineer CRM setups where contacts, calls, emails, and deal updates capture automatically.',
    problemSolved:
      'Stale deals, duplicate contacts, manual follow-up reminders, and pipeline reports nobody trusts.',
    whoFor: 'Sales-led B2B teams, agencies, and high-ticket service businesses losing track of active opportunities.',
    timeline: '2–5 weeks',
    pricingNote: 'Fixed scope based on tool stack & migration needs',
    stack: ['HubSpot', 'Supabase / Custom CRM', 'Calendly', 'Email & WhatsApp Hooks', 'n8n'],
    pillars: [
      {
        title: 'Lean Pipeline Stages',
        detail: 'Clear deal stages defined by concrete exit criteria instead of vague percentages.',
      },
      {
        title: 'Automatic Activity Capture',
        detail: 'Form fills, bookings, emails, and call summaries flow straight into the contact timeline without manual typing.',
      },
      {
        title: 'Hygiene & Deduplication',
        detail: 'Validation rules keep phone numbers, domains, and ownership clean as lead volume grows.',
      },
      {
        title: 'Actionable Reminders',
        detail: 'Stalled deals trigger calm, specific nudges — not noisy notification spam.',
      },
    ],
    deliverables: [
      'CRM schema & stage architecture',
      'Automated lead ingestion & deduplication',
      'Booking, email & task sync',
      'Pipeline & source reporting views',
      'Short operator guide for your team',
    ],
  },
  {
    slug: 'gtm-engineering',
    number: '07',
    pillar: 'Revenue & Operating Systems',
    title: 'GTM Engineering',
    tagline: 'Pipeline built like reliable infrastructure.',
    shortDesc: 'Structured lead enrichment, routing rules, speed-to-lead workflows, and attribution connecting marketing directly to revenue.',
    overview:
      'Growth gets fragile when campaigns run in isolation from your CRM and delivery team. We connect inquiry sources, enrichment, qualification, and instant follow-up into one measurable pipeline.',
    problemSolved:
      'Slow response times on inbound leads, unranked outreach lists, and no visibility into which channels turn into real projects.',
    whoFor: 'Founders, agencies, and B2B revenue teams building a repeatable inbound and outbound engine.',
    timeline: '3–6 weeks',
    pricingNote: 'Scoped per workflow stack',
    stack: ['Webhooks', 'n8n', 'CRM APIs', 'Enrichment APIs', 'Email Sequencing', 'Analytics'],
    pillars: [
      {
        title: 'Speed-to-Lead Routing',
        detail: 'Inbound inquiries are enriched, routed to the right owner, and acknowledged in minutes instead of days.',
      },
      {
        title: 'Clean Data Enrichment',
        detail: 'Automatically attach company context and fit signals before your team spends time researching a prospect.',
      },
      {
        title: 'Structured Follow-Up',
        detail: 'Timely, context-aware reminders and sequences tied to actual reply and booking status.',
      },
      {
        title: 'Honest Attribution',
        detail: 'Track inquiries from landing page to discovery call to closed project without fragile spreadsheets.',
      },
    ],
    deliverables: [
      'Lead routing & enrichment workflow',
      'Instant inquiry notification system',
      'CRM attribution & funnel tracking',
      'Follow-up automation & reply stops',
      'Monitoring & handoff documentation',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
