import { useState } from 'react';
import {
  Inbox,
  GitBranch,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  ArrowDown,
} from 'lucide-react';

interface FlowScenario {
  id: string;
  label: string;
  trigger: { title: string; detail: string };
  route: { title: string; detail: string };
  automate: { title: string; detail: string };
  gate: { title: string; detail: string };
  outcome: { title: string; detail: string };
  statusTag: string;
}

const SCENARIOS: FlowScenario[] = [
  {
    id: 'lead',
    label: 'Inbound Lead',
    trigger: {
      title: 'Website form or call received',
      detail: 'Captures name, requirement, and source automatically',
    },
    route: {
      title: 'Validate & deduplicate',
      detail: 'Checks existing CRM records with deterministic rules',
    },
    automate: {
      title: 'Enrich, log & acknowledge',
      detail: 'Creates deal, sends instant reply, schedules follow-up',
    },
    gate: {
      title: 'Confidence / high-value gate',
      detail: 'Routes complex briefs directly to a founder with context',
    },
    outcome: {
      title: 'Booked call & clean timeline',
      detail: 'Zero copy-pasting between inbox, sheets, and CRM',
    },
    statusTag: 'Lead → CRM → Booking',
  },
  {
    id: 'onboarding',
    label: 'Client Onboarding',
    trigger: {
      title: 'Proposal accepted',
      detail: 'Single confirmation kicks off internal delivery setup',
    },
    route: {
      title: 'Generate workspace & scope',
      detail: 'Creates project folder, task milestones, and intake link',
    },
    automate: {
      title: 'Send access checklist & reminders',
      detail: 'Tracks missing assets and sends polite automatic nudges',
    },
    gate: {
      title: 'Team kickoff review',
      detail: 'Confirms credentials and constraints before build begins',
    },
    outcome: {
      title: 'Ready for week-one diagnostic',
      detail: 'Every project starts cleanly with nothing buried in chat',
    },
    statusTag: 'Signed → Workspace → Kickoff',
  },
  {
    id: 'support',
    label: 'Support Triage',
    trigger: {
      title: 'Incoming ticket or email',
      detail: 'Reads message, attachment, and account context',
    },
    route: {
      title: 'Classify intent & urgency',
      detail: 'Separates routine questions from billing or outage issues',
    },
    automate: {
      title: 'Draft grounded response',
      detail: 'Uses approved internal docs and live order status only',
    },
    gate: {
      title: 'Low-confidence escalation',
      detail: 'Flags edge cases for human sign-off before sending',
    },
    outcome: {
      title: 'Logged, replayable resolution',
      detail: 'Full audit trail of every action and exception',
    },
    statusTag: 'Ticket → Triage → Audit Log',
  },
];

export function SystemFlowDiagram() {
  const [activeId, setActiveId] = useState<string>('lead');
  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  const steps = [
    { icon: Inbox, tag: '01 Trigger', ...scenario.trigger, accent: false },
    { icon: GitBranch, tag: '02 Rules', ...scenario.route, accent: false },
    { icon: Cpu, tag: '03 Automation', ...scenario.automate, accent: true },
    { icon: ShieldCheck, tag: '04 Human Gate', ...scenario.gate, accent: false },
    { icon: CheckCircle2, tag: '05 Output', ...scenario.outcome, accent: false },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E4E2DA] bg-white shadow-[0_12px_40px_rgba(7,26,61,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E2DA] bg-[#FAF9F6] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#1D54E8]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#42526B]">
            How a system runs
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#607089]">{scenario.statusTag}</span>
      </div>

      <div className="border-b border-[#E4E2DA] bg-white px-4 py-2.5">
        <div
          className="flex gap-1.5 overflow-x-auto pb-0.5"
          role="tablist"
          aria-label="Example workflows"
        >
          {SCENARIOS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors sm:px-3 sm:text-[12.5px] ${
                  active
                    ? 'bg-[#071A3D] text-white'
                    : 'bg-[#F2F1EC] text-[#42526B] hover:bg-[#E4E2DA] hover:text-[#071A3D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-system-dots relative p-4 sm:p-5">
        <ol className="space-y-2.5">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <li key={step.tag} className="relative">
                <div
                  className={`flex items-start gap-3.5 rounded-xl border px-3.5 py-3 transition-colors ${
                    step.accent
                      ? 'border-[#C7D8FC] bg-[#EEF3FE]'
                      : 'border-[#E4E2DA] bg-white'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                      step.accent
                        ? 'border-[#1D54E8]/30 bg-[#1D54E8] text-white'
                        : 'border-[#E4E2DA] bg-[#FAF9F6] text-[#071A3D]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#607089]">
                        {step.tag}
                      </p>
                      {step.accent ? (
                        <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#1D54E8] ring-1 ring-[#C7D8FC]">
                          Logged
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-[14px] font-semibold text-[#071A3D]">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-[#42526B]">
                      {step.detail}
                    </p>
                  </div>
                </div>
                {idx < steps.length - 1 ? (
                  <div className="flex justify-center py-0.5" aria-hidden="true">
                    <ArrowDown className="h-3.5 w-3.5 text-[#1D54E8]/55" />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
