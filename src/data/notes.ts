export interface NoteArticle {
  slug: string;
  category: 'Operations' | 'AI Engineering' | 'Revenue' | 'Strategy' | 'Delivery';
  title: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const NOTE_CATEGORIES = [
  'All',
  'Operations',
  'AI Engineering',
  'Revenue',
  'Strategy',
  'Delivery',
] as const;

export const NOTES: NoteArticle[] = [
  {
    slug: 'automation-roi-is-a-measurement-problem',
    category: 'Operations',
    title: 'Automation ROI is a measurement problem, not a technology problem',
    date: 'July 14, 2026',
    readTime: '2 min read',
    author: 'House of Workflow',
    excerpt:
      'Most automation projects disappoint not because the tools fail, but because nobody wrote down how long the manual process actually took before building.',
    sections: [
      {
        heading: 'Start with a baseline, not a tool demo',
        paragraphs: [
          'When teams get excited about automation, the first conversation almost always jumps to tools: which LLM, which workflow builder, which agent framework. Three months later, nobody can say for certain whether the business actually saved time or simply moved the work into a new dashboard.',
          'Before building anything, map the plain reality: how many times does this task run each week, who touches it, how often does it stall waiting for someone, and what breaks when a step is missed? Even a rough one-week log beats a polished guess.',
        ],
      },
      {
        heading: 'Track cycle time and errors, not just hours',
        paragraphs: [
          'Hours saved is helpful, yet rarely the biggest business win. Often the real impact is response speed — replying to an inquiry in two minutes instead of twelve hours — or consistency, so invoices, onboarding checklists, and CRM notes stop getting skipped on busy Fridays.',
          'A clean workflow should expose simple operational numbers from day one: runs completed, exceptions routed to humans, and median time from trigger to outcome.',
        ],
      },
      {
        heading: 'Kill steps before automating them',
        paragraphs: [
          'Half the value of a proper diagnostic happens before any code is written. When you trace every spreadsheet export and approval email, you routinely discover two steps that only existed because of an older tool limitation. Deleting unnecessary work is always faster and cheaper than automating it.',
        ],
      },
    ],
  },
  {
    slug: 'agents-need-permissions-not-personalities',
    category: 'AI Engineering',
    title: 'Agents need permissions, not personalities',
    date: 'June 28, 2026',
    readTime: '2 min read',
    author: 'House of Workflow',
    excerpt:
      'A clever system prompt will not protect your operations. Reliable AI systems rely on tight tool permissions, structured outputs, and explicit human handoffs.',
    sections: [
      {
        heading: 'Stop designing personas and start designing boundaries',
        paragraphs: [
          'Too much AI product work obsesses over tone and persona ("act like a friendly senior advisor") while giving the model broad access to write records, send emails, or update billing state without checks.',
          'In real business operations, reliability comes from boring engineering controls: narrow API scopes, strict input/output schemas, validation checks before writes, and clear limits on what the agent is allowed to trigger autonomously.',
        ],
      },
      {
        heading: 'Confidence routing protects your reputation',
        paragraphs: [
          'Not every incoming message or document is neat. When context is ambiguous, incomplete, or financially sensitive, the safest and smartest move is handing it directly to a human with a crisp summary of what was extracted and what looks uncertain.',
          'Customers forgive waiting a few minutes for a thoughtful person. They rarely forgive an automated system confidently giving them the wrong answer.',
        ],
      },
      {
        heading: 'Make every action inspectable',
        paragraphs: [
          'If an agent updates a CRM record or sends a follow-up, your team should be able to open a log and see exactly what triggered it, what context it read, and which tool call executed. Observability turns an experiment into a system you can actually trust.',
        ],
      },
    ],
  },
  {
    slug: 'the-crm-adoption-problem-is-a-typing-problem',
    category: 'Revenue',
    title: 'The CRM adoption problem is a typing problem',
    date: 'June 9, 2026',
    readTime: '2 min read',
    author: 'House of Workflow',
    excerpt:
      'Sales teams do not ignore CRMs out of laziness. They ignore them because entering the same details in three places steals time from actual selling.',
    sections: [
      {
        heading: 'Every required field is a tax',
        paragraphs: [
          'When leadership wants cleaner pipeline reports, the default reaction is adding more mandatory dropdowns and weekly CRM reminders. What usually happens instead is rushed, inaccurate data entered five minutes before the pipeline meeting.',
          'If information already lives in a web form, calendar booking, email thread, or call transcript, a person should never have to retype it into the CRM.',
        ],
      },
      {
        heading: 'Capture automatically, ask humans only for judgment',
        paragraphs: [
          'Automate the factual record: contact details, inquiry source, booking status, last reply timestamp, and clean call summaries. Save human input for the things software cannot know — nuance, urgency, and next strategy.',
          'Once a CRM helps reps respond faster and forget fewer follow-ups, adoption stops being an enforcement problem.',
        ],
      },
    ],
  },
  {
    slug: 'build-versus-buy-in-the-ai-era',
    category: 'Strategy',
    title: 'Build versus buy, honestly, in the AI era',
    date: 'May 21, 2026',
    readTime: '2 min read',
    author: 'House of Workflow',
    excerpt:
      'Custom software is faster to build than ever — which does not mean you should build everything from scratch. Here is how we decide what deserves custom work.',
    sections: [
      {
        heading: 'Buy commodities, build your real edge',
        paragraphs: [
          'Nobody needs a custom email server, custom accounting ledger, or custom video conferencing tool. Mature off-the-shelf software is usually cheaper, better tested, and easier to hire around for standard back-office functions.',
          'Custom builds shine in the gaps — the specific approval workflow, quoting logic, client portal, or cross-tool orchestration that defines how your business actually operates.',
        ],
      },
      {
        heading: 'Beware the Frankenstein stack',
        paragraphs: [
          'On the other side, stacking six disconnected SaaS subscriptions glued together by brittle zaps creates hidden maintenance costs and data silos. When a team spends more energy maintaining workarounds than serving customers, a focused custom layer simplifies everything.',
        ],
      },
    ],
  },
  {
    slug: 'shadow-mode-is-the-only-safe-cutover',
    category: 'Delivery',
    title: 'Shadow mode is the only safe cutover',
    date: 'April 30, 2026',
    readTime: '2 min read',
    author: 'House of Workflow',
    excerpt:
      'Switching an entire operation to a new automated workflow on Monday morning is asking for trouble. Running it quietly alongside the real process first earns real trust.',
    sections: [
      {
        heading: 'Test against messy reality, not clean sample data',
        paragraphs: [
          'Every automation looks effortless with five tidy demo records. Real traffic arrives with typos, duplicate submissions, half-empty forms, out-of-order emails, and unusual customer requests.',
          'In shadow mode, the new system ingests real events and logs what it would have sent or updated — without actually touching the customer or overwriting live records.',
        ],
      },
      {
        heading: 'Cut over only when the comparisons are boring',
        paragraphs: [
          'Review a week of shadow outputs next to what your team actually did. Fix the edge cases you discover, refine confidence thresholds, and flip the switch only when the automated path feels predictable and calm.',
        ],
      },
    ],
  },
];

export function getNoteBySlug(slug: string): NoteArticle | undefined {
  return NOTES.find((n) => n.slug === slug);
}
