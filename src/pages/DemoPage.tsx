import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { DEMO_INTEGRATIONS } from '../data/site';

interface DemoPageProps {
  onOpenBooking: () => void;
}

const USE_CASES = [
  {
    id: 'receptionist',
    label: 'Receptionist',
    goal: 'Answers inbound calls, captures intent, and books or routes callers cleanly.',
    samplePrompt: '"Thanks for calling — are you looking to schedule a visit or ask about an existing inquiry?"',
    steps: ['Capture name & reason', 'Check FAQ rules', 'Book slot or route to team', 'Log call summary in CRM'],
  },
  {
    id: 'setter',
    label: 'Appointment Setter',
    goal: 'Calls back new web leads quickly and confirms calendar availability.',
    samplePrompt: '"You requested a quick walk-through earlier — would tomorrow morning or afternoon work better?"',
    steps: ['Pull inquiry context', 'Confirm fit criteria', 'Offer live calendar times', 'Send confirmation email'],
  },
  {
    id: 'qualification',
    label: 'Lead Qualification',
    goal: 'Gathers structured project requirements before a founder spends time on a call.',
    samplePrompt: '"To point you to the right team, roughly how many people touch this process each week?"',
    steps: ['Ask 3 scoped questions', 'Classify priority', 'Escalate high-fit leads', 'Write structured CRM record'],
  },
  {
    id: 'support',
    label: 'Customer Service',
    goal: 'Handles routine order or account questions and escalates anything sensitive.',
    samplePrompt: '"I found your latest record — would you like me to send a status summary or connect you with support?"',
    steps: ['Verify account record', 'Answer approved FAQs', 'Flag edge cases', 'Trigger human handoff'],
  },
  {
    id: 'followup',
    label: 'Follow-Up & Reminders',
    goal: 'Confirms upcoming appointments and politely follows up on overdue items.',
    samplePrompt: '"Just checking in ahead of your scheduled appointment tomorrow — still good for that time?"',
    steps: ['Trigger from calendar/sheet', 'Confirm or reschedule', 'Stop sequence on reply', 'Update team board'],
  },
];

export function DemoPage({ onOpenBooking }: DemoPageProps) {
  const [activeCaseId, setActiveCaseId] = useState(USE_CASES[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const activeCase = USE_CASES.find((c) => c.id === activeCaseId) ?? USE_CASES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || phone.trim().length < 7) {
      setError('Please enter your name, a valid email address, and a reachable phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="animate-enter">
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="bg-system-grid relative">
          <div className="relative mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-24">
            <SectionEyebrow label="AI Voice & Workflow Demo" />
            <h1 className="mt-5 max-w-3xl font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071A3D] sm:text-[52px]">
              Inbound calls handled with structure — not scripts that trap people.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#42526B]">
              Explore how a scoped AI voice workflow answers inquiries, qualifies requests, updates
              your CRM, and escalates ambiguous conversations directly to a human teammate.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Use-Case Studio */}
      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Voice agent use cases">
            {USE_CASES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === activeCaseId}
                onClick={() => setActiveCaseId(item.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                  item.id === activeCaseId
                    ? 'bg-[#071A3D] text-white'
                    : 'border border-[#CFC9BD] bg-white text-[#42526B] hover:border-[#071A3D] hover:text-[#071A3D]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Flow Preview */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-7 lg:col-span-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#1D54E8]">
                  Selected workflow · {activeCase.label}
                </p>
                <h2 className="mt-2 font-display text-[26px] font-semibold text-[#071A3D]">
                  {activeCase.goal}
                </h2>
                <blockquote className="mt-5 rounded-xl border border-[#C7D8FC] bg-white p-4 font-serif text-[21px] italic leading-snug text-[#071A3D]">
                  {activeCase.samplePrompt}
                </blockquote>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {activeCase.steps.map((step, i) => (
                    <div
                      key={step}
                      className="flex items-center gap-3 rounded-xl border border-[#E4E2DA] bg-white p-3.5 text-[14px] text-[#071A3D]"
                    >
                      <span className="font-mono text-[11px] font-medium text-[#1D54E8]">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2.5 border-t border-[#E4E2DA] pt-5 text-[13.5px] text-[#42526B]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#1D54E8]" aria-hidden="true" />
                <span>Every call transcript, extracted field, and escalation is logged.</span>
              </div>
            </div>

            {/* Callback Demo Form */}
            <div className="rounded-2xl border border-[#E4E2DA] bg-white p-7 shadow-[0_8px_30px_rgba(7,26,61,0.05)] lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF3FE] text-[#1D54E8]">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-[18px] font-semibold text-[#071A3D]">
                    Request a demo callback
                  </h3>
                  <p className="text-[12.5px] text-[#607089]">
                    Scenario: {activeCase.label}
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#C7D8FC] bg-[#EEF3FE] p-5 text-[14.5px] text-[#071A3D]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1D54E8]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">Demo request captured locally.</p>
                      <p className="mt-1 text-[#42526B]">
                        This local rebuild does not place live outbound phone calls. To test a live
                        workflow walk-through, book a discovery call with Jay instead.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setPhone('');
                        }}
                        className="mt-3 cursor-pointer text-[13.5px] font-medium text-[#1D54E8] hover:underline"
                      >
                        Reset form
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#42526B]"
                    >
                      Full name
                    </label>
                    <input
                      id="demo-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#CFC9BD] bg-white px-3.5 text-[14.5px] text-[#071A3D] placeholder:text-[#607089] focus:border-[#1D54E8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#42526B]"
                    >
                      Work email
                    </label>
                    <input
                      id="demo-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#CFC9BD] bg-white px-3.5 text-[14.5px] text-[#071A3D] placeholder:text-[#607089] focus:border-[#1D54E8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#42526B]"
                    >
                      Phone number
                    </label>
                    <input
                      id="demo-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#CFC9BD] bg-white px-3.5 text-[14.5px] text-[#071A3D] placeholder:text-[#607089] focus:border-[#1D54E8] focus:outline-none"
                    />
                  </div>

                  {error ? <p className="text-[13px] text-red-700">{error}</p> : null}

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D54E8] px-6 text-[14.5px] font-medium text-white transition-colors hover:bg-[#1644C0]"
                  >
                    Preview Callback Request
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p className="text-center text-[12px] text-[#607089]">
                    Live telephony wiring requires Turnstile &amp; backend endpoint in production.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Relevant Integrations Only (no Spotify!) */}
          <div className="mt-16 border-t border-[#E4E2DA] pt-10">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
              Connects with common operational tools
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
              {DEMO_INTEGRATIONS.map((logo) => (
                <img
                  key={logo.name}
                  src={logo.src}
                  alt={logo.name}
                  loading="lazy"
                  className="h-7 w-auto max-w-[120px] object-contain opacity-75 grayscale transition-opacity hover:opacity-100"
                />
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#1D54E8] hover:underline"
            >
              See how we roll workflows out safely in shadow mode
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBand onOpenBooking={onOpenBooking} />
    </div>
  );
}
