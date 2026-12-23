import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { SystemFlowDiagram } from '../components/ui/SystemFlowDiagram';
import { ProjectCard } from '../components/ui/ProjectCard';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { SERVICE_PILLARS, SERVICES } from '../data/services';
import { FLAGSHIP_PROJECTS } from '../data/projects';
import { PROCESS_STAGES } from '../data/process';
import { TEAM, STARTING_PRICING, HOME_FAQS, INDUSTRIES } from '../data/site';

interface HomePageProps {
  onOpenBooking: () => void;
}

export function HomePage({ onOpenBooking }: HomePageProps) {
  const processPreview = [
    PROCESS_STAGES[0],
    PROCESS_STAGES[1],
    {
      ...PROCESS_STAGES[3],
      number: '03',
      phase: 'Build & Shadow Mode',
      window: 'Week 4–12',
      promise: 'Test alongside real work before switchover.',
    },
    {
      ...PROCESS_STAGES[5],
      number: '04',
      phase: 'Ownership & Handoff',
      window: 'Go-live+',
      promise: 'Full code access, logs, and plain runbooks.',
    },
  ];

  return (
    <div className="animate-enter">
      {/* 1. Outcome & Positioning Hero */}
      <section className="relative overflow-hidden border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="bg-system-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#1D54E8]/[0.06] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-16 pt-12 md:px-6 md:pb-24 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-20">
          <div className="lg:col-span-7">
            <SectionEyebrow label="Systems for modern businesses" />

            <h1 className="mt-6 text-balance font-display text-[38px] font-semibold leading-[1.07] tracking-[-0.035em] text-[#071A3D] sm:text-[50px] lg:text-[62px]">
              Your business doesn&apos;t need more effort. It needs better{' '}
              <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-[#1D54E8]">
                systems.
              </span>
            </h1>

            <p className="mt-6 max-w-[560px] text-[17px] leading-[1.6] text-[#42526B] sm:text-[18.5px]">
              We design and build custom websites, internal software, and AI automations that
              remove repetitive manual work and keep your operations running reliably behind the
              scenes.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D54E8] px-6 text-[15px] font-medium text-white transition-all duration-150 hover:bg-[#1644C0] active:scale-[0.99]"
              >
                Book a Discovery Call
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/work"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#CFC9BD] bg-white px-6 text-[15px] font-medium text-[#071A3D] transition-colors hover:border-[#071A3D] hover:bg-[#F2F1EC]"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid max-w-[560px] grid-cols-1 gap-4 border-t border-[#E4E2DA] pt-6 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="font-display text-[15px] font-semibold text-[#071A3D]">
                  No templates
                </p>
                <p className="mt-0.5 text-[13px] leading-snug text-[#42526B]">
                  Scoped and engineered around your actual workflow.
                </p>
              </div>
              <div>
                <p className="font-display text-[15px] font-semibold text-[#071A3D]">
                  Human-safe AI
                </p>
                <p className="mt-0.5 text-[13px] leading-snug text-[#42526B]">
                  Confidence gates, audit logs, and clear escalation.
                </p>
              </div>
              <div>
                <p className="font-display text-[15px] font-semibold text-[#071A3D]">
                  You own the code
                </p>
                <p className="mt-0.5 text-[13px] leading-snug text-[#42526B]">
                  Documented handoff with zero agency lock-in.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SystemFlowDiagram />
          </div>
        </div>
      </section>

      {/* 2. Short Positioning Strip */}
      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 py-10 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p className="max-w-xl font-display text-[20px] font-medium leading-snug tracking-[-0.02em] text-[#071A3D] sm:text-[22px]">
            We find the work that shouldn&apos;t require human effort — and build reliable
            systems around it.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Websites', 'Custom Software', 'AI Automation', 'CRM Systems'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#E4E2DA] bg-[#FAF9F6] px-3.5 py-1.5 font-mono text-[11.5px] text-[#42526B]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Capabilities — 3 Asymmetric Pillars */}
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow index="01" label="Capabilities" />
              <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071A3D] sm:text-[42px]">
                Three disciplines. One operating system.
              </h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-[#42526B]">
                Websites bring inquiries in. Automations keep work moving. Internal software and
                CRMs give your team a clear place to operate.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex w-fit shrink-0 items-center gap-1.5 text-[14.5px] font-medium text-[#1D54E8] transition-colors hover:text-[#1644C0]"
            >
              View all 7 services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 divide-y divide-[#E4E2DA] overflow-hidden rounded-2xl border border-[#E4E2DA] bg-white">
            {SERVICE_PILLARS.map((pillar) => {
              const pillarServices = pillar.slugs
                .map((slug) => SERVICES.find((s) => s.slug === slug))
                .filter((s): s is NonNullable<typeof s> => Boolean(s));

              return (
                <div
                  key={pillar.id}
                  className="grid gap-6 p-6 transition-colors hover:bg-[#FAF9F6]/60 sm:p-8 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-5">
                    <span className="font-mono text-[12px] font-medium text-[#1D54E8]">
                      {pillar.number}
                    </span>
                    <h3 className="mt-2 font-display text-[24px] font-semibold tracking-[-0.02em] text-[#071A3D] sm:text-[26px]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#42526B]">
                      {pillar.summary}
                    </p>
                    <p className="mt-4 border-l-2 border-[#1D54E8]/40 pl-3 text-[13.5px] font-medium text-[#071A3D]">
                      {pillar.outcome}
                    </p>
                  </div>

                  <div className="grid gap-3 lg:col-span-7">
                    {pillarServices.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="group flex items-start justify-between gap-4 rounded-xl border border-[#E4E2DA] bg-[#FAF9F6] p-4 transition-colors hover:border-[#1D54E8]/50 hover:bg-white"
                      >
                        <div>
                          <p className="font-display text-[16px] font-semibold text-[#071A3D] group-hover:text-[#1D54E8]">
                            {service.title}
                          </p>
                          <p className="mt-1 text-[13.5px] leading-snug text-[#42526B]">
                            {service.shortDesc}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-[#607089] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D54E8]"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Selected Work */}
      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow index="02" label="Selected work" />
              <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071A3D] sm:text-[42px]">
                Built for clarity, craft, and conversion.
              </h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-[#42526B]">
                Four flagship web builds across real estate, hospitality, D2C, and global trade.
                Explore live interactive previews or inspect the full portfolio including industry
                prototypes.
              </p>
            </div>
            <Link
              to="/work"
              className="inline-flex w-fit shrink-0 items-center gap-1.5 text-[14.5px] font-medium text-[#1D54E8] transition-colors hover:text-[#1644C0]"
            >
              View all 8 showcases
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {FLAGSHIP_PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Process Preview (Surfacing the strongest B2B content from /process) */}
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow index="03" label="How we work" />
              <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071A3D] sm:text-[42px]">
                No surprises at cutover.
              </h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-[#42526B]">
                Every system follows a calm, accountable sequence: map the real workflow first,
                test alongside your team in shadow mode, and hand over full ownership.
              </p>
            </div>
            <Link
              to="/process"
              className="inline-flex w-fit shrink-0 items-center gap-1.5 text-[14.5px] font-medium text-[#1D54E8] transition-colors hover:text-[#1644C0]"
            >
              Read the full 6-stage plan
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processPreview.map((stage) => (
              <div
                key={stage.number}
                className="flex flex-col rounded-2xl border border-[#E4E2DA] bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-medium text-[#1D54E8]">
                    {stage.number}
                  </span>
                  <span className="rounded-full bg-[#F2F1EC] px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#42526B]">
                    {stage.window}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[20px] font-semibold tracking-[-0.02em] text-[#071A3D]">
                  {stage.phase}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#42526B]">
                  {stage.promise}
                </p>
              </div>
            ))}
          </div>

          {/* Quiet industries line */}
          <div className="mt-10 border-t border-[#E4E2DA] pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
              Industries we build for
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#42526B]">
              {INDUSTRIES.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* 6. The Team (Founder-Led, Harmonized Portraits) */}
      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <SectionEyebrow index="04" label="The team" />
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071A3D] sm:text-[42px]">
              Small team. Direct builders.
            </h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#42526B]">
              You speak directly with the engineers scoping and building your system — never
              passed through account managers or outsourced handoffs. Based in Pune, working with
              teams everywhere.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {TEAM.map((member) => (
              <div key={member.name} className="group flex flex-col">
                <div className="aspect-[4/4] overflow-hidden rounded-2xl border border-[#E4E2DA] bg-[#ECEAE3]">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    className={
                      member.portraitMode === 'cutout'
                        ? 'h-full w-full object-contain object-bottom pt-3 mix-blend-multiply grayscale contrast-[1.08]'
                        : 'h-full w-full object-cover object-top grayscale contrast-[1.08] brightness-[0.98]'
                    }
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[19px] font-semibold text-[#071A3D]">
                      {member.name}
                    </h3>
                    <p className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#1D54E8]">
                      {member.role}
                    </p>
                  </div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4E2DA] text-[#42526B] transition-colors hover:border-[#071A3D] hover:text-[#071A3D]"
                    aria-label={`${member.name} on LinkedIn`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#42526B]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Transparent Starting Scopes + Conversion FAQ */}
      <section className="bg-[#FAF9F6]" id="faq">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <SectionEyebrow index="05" label="Pricing & questions" />
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071A3D] sm:text-[42px]">
              Clear starting scopes before we quote.
            </h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#42526B]">
              Every project is scoped on a short discovery call so pricing matches the actual
              work required — no vague retainers or mystery numbers.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {STARTING_PRICING.map((tier) => (
              <div
                key={tier.label}
                className={`flex flex-col rounded-2xl border p-7 ${
                  tier.featured
                    ? 'border-[#1D54E8] bg-white shadow-[0_8px_30px_rgba(29,84,232,0.08)]'
                    : 'border-[#E4E2DA] bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#42526B]">
                    {tier.label}
                  </span>
                  {tier.featured ? (
                    <span className="rounded-full bg-[#EEF3FE] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#1D54E8]">
                      Popular start
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 font-display text-[36px] font-semibold tracking-[-0.03em] text-[#071A3D]">
                  {tier.price}
                </p>
                <p className="text-[13px] text-[#607089]">{tier.cadence}</p>
                <p className="mt-4 text-[14.5px] leading-relaxed text-[#42526B]">{tier.summary}</p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-[#E4E2DA] pt-5 text-[14px] text-[#071A3D]">
                  {tier.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1D54E8]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.025em] text-[#071A3D]">
                Before you book a call
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#42526B]">
                Straight answers to the practical questions buyers ask most often.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#1D54E8] hover:underline"
              >
                Ask a specific question
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={HOME_FAQS} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Final Dark CTA Band */}
      <FinalCtaBand
        onOpenBooking={onOpenBooking}
        secondaryTo="/demo"
        secondaryLabel="Try AI Voice Demo"
      />
    </div>
  );
}
