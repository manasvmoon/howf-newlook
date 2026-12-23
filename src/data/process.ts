export interface ProcessStage {
  number: string;
  phase: string;
  window: string;
  promise: string;
  description: string;
  deliverables: string[];
  clientRole: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    phase: 'Diagnostic',
    window: 'Week 1–2',
    promise: 'Map the work before touching a tool.',
    description:
      'We watch how the process actually runs today — where time disappears, where errors slip in, and which steps should be simplified or deleted before anything gets automated.',
    deliverables: [
      'Current-state workflow map',
      'Bottleneck & exception inventory',
      'Scoped build plan & honest timeline',
    ],
    clientRole: 'Walk us through how the work runs today and share the tools involved.',
  },
  {
    number: '02',
    phase: 'Architecture',
    window: 'Week 2–4',
    promise: 'Decide where code runs and where humans stay.',
    description:
      'We design the exact data flow, permissions, error handling, and fallback paths. Deterministic rules handle predictable logic; AI handles language and ambiguity with clear confidence gates.',
    deliverables: [
      'System architecture & data schema',
      'Failure-mode & human handoff rules',
      'Fixed milestone execution plan',
    ],
    clientRole: 'Review edge cases, confirm approval rules, and green-light scope.',
  },
  {
    number: '03',
    phase: 'Foundation',
    window: 'Week 4–7',
    promise: 'Wire clean integrations and safe test environments.',
    description:
      'We set up repository structure, API credentials, staging data, logging, and automated alerts so every workflow is observable before real customer traffic touches it.',
    deliverables: [
      'Authenticated staging integrations',
      'Structured event & error logging',
      'Core interface or workflow skeleton',
    ],
    clientRole: 'Provide scoped sandbox/API access and confirm sample test records.',
  },
  {
    number: '04',
    phase: 'Build',
    window: 'Week 6–12',
    promise: 'Ship working slices you can inspect weekly.',
    description:
      'We build the real workflows, websites, or internal interfaces in focused iterations. You see tangible working software every step of the way — not static decks.',
    deliverables: [
      'Production-ready code & automations',
      'Confidence thresholds & human review queue',
      'End-to-end test scenarios',
    ],
    clientRole: 'Test weekly builds against real scenarios and flag practical nuances.',
  },
  {
    number: '05',
    phase: 'Shadow & Cutover',
    window: 'Week 10–14',
    promise: 'Prove reliability alongside your current process.',
    description:
      'New systems run in shadow mode beside your existing process first. We compare outputs, fix edge cases, and switch over only once the system earns trust.',
    deliverables: [
      'Shadow-run comparison report',
      'Edge-case adjustments & load checks',
      'Controlled production cutover',
    ],
    clientRole: 'Spot-check shadow outputs and approve go-live timing.',
  },
  {
    number: '06',
    phase: 'Ownership',
    window: 'Week 14+',
    promise: 'You own the code, the data, and the runbook.',
    description:
      'We hand over full repository ownership, clear operating documentation, and walkthrough recordings. Stay on an optional monthly care plan if you want ongoing tuning — never because you are locked in.',
    deliverables: [
      'Full source code & workflow exports',
      'Plain-English operating runbook',
      'Team handover session',
    ],
    clientRole: 'Take ownership with optional ongoing tuning whenever needed.',
  },
];

export const OPERATING_PRINCIPLES = [
  {
    number: '01',
    title: 'Measure first, automate second',
    detail: 'Automating a fuzzy process only makes the mess happen faster. We clarify what happens today and what "better" actually looks like before writing code.',
  },
  {
    number: '02',
    title: 'Deterministic where it counts',
    detail: 'Routing, billing, permissions, and validation belong in predictable code. AI is used only where interpreting messy human input genuinely helps.',
  },
  {
    number: '03',
    title: 'Autonomy is earned',
    detail: 'Every workflow begins with visibility, logging, and clear human escalation. Wider autonomy only comes after real-world reliability is proven.',
  },
  {
    number: '04',
    title: 'You own the system and the code',
    detail: 'No black-box agencies and no hostage retainers. Everything we build is documented, structured cleanly, and handed over in your own environment.',
  },
];

export const RISKS_MITIGATED = [
  {
    risk: 'Scope creep mid-build',
    mitigation: 'Clear written scope and weekly working checkpoints. If priorities shift, we swap or phase items explicitly instead of catching you with unexpected invoices.',
  },
  {
    risk: 'Model mistakes on edge cases',
    mitigation: 'Strict tool permissions, deterministic checks around critical fields, and confidence routing that sends ambiguous items straight to a human reviewer.',
  },
  {
    risk: 'Disrupting daily operations at launch',
    mitigation: 'Shadow mode runs new automation alongside your existing workflow before switchover — nothing breaks live customer commitments on day one.',
  },
  {
    risk: 'Dependency after handoff',
    mitigation: 'Standard stacks (React, TypeScript, Postgres, n8n), readable code, full repo access, and plain-English runbooks so any competent engineer can step in.',
  },
];
