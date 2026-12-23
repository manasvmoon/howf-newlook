import { ArrowUpRight, Check, X } from 'lucide-react';
import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { OPERATING_PRINCIPLES } from '../data/process';
import { TEAM } from '../data/site';

interface AboutPageProps {
  onOpenBooking: () => void;
}

export function AboutPage({ onOpenBooking }: AboutPageProps) {
  return (
    <div className="animate-enter">
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="bg-system-grid relative">
          <div className="relative mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-24">
            <SectionEyebrow label="About House of Workflow" />
            <h1 className="mt-5 max-w-4xl font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071A3D] sm:text-[52px]">
              Build the{' '}
              <span className="font-serif text-[1.1em] font-normal italic text-[#1D54E8]">
                quiet
              </span>{' '}
              operating systems behind modern businesses.
            </h1>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-[#42526B]">
              Most businesses don&apos;t need more people repeating the same work every day. They
              need secure, straightforward systems that remove repetitive effort and give teams
              room to focus on work that actually matters.
            </p>
          </div>
        </div>
      </section>

      {/* Belief & Positioning */}
      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 md:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionEyebrow label="Our positioning" />
            <h2 className="mt-4 font-display text-[30px] font-semibold leading-tight tracking-[-0.025em] text-[#071A3D]">
              Websites and AI are our capabilities. Systems are our category.
            </h2>
          </div>
          <div className="space-y-5 text-[16px] leading-[1.7] text-[#42526B] lg:col-span-7">
            <p>
              We started building as House of Workflow in Pune because we kept seeing capable
              businesses held back by disconnected tools, manual follow-ups, and websites that
              failed to explain what they actually do.
            </p>
            <p>
              Today our work focuses on custom websites, internal software, CRM engineering, and
              AI workflow automations. Every project is judged by one practical standard: does it
              save time, reduce friction, improve consistency, and make the business easier to
              choose?
            </p>
          </div>
        </div>
      </section>

      {/* Clear Boundaries */}
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#C7D8FC] bg-white p-7">
              <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#1D54E8]">
                What we are
              </h2>
              <ul className="mt-5 space-y-3 text-[15px] text-[#071A3D]">
                {[
                  'Direct engineers and builders you speak with from day one',
                  'Focused on clear, durable systems with human safeguards',
                  'Transparent about scope, pricing, and trade-offs',
                  'Committed to handing over code and documentation you own',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D54E8]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E4E2DA] bg-white p-7">
              <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#607089]">
                What we are not
              </h2>
              <ul className="mt-5 space-y-3 text-[15px] text-[#42526B]">
                {[
                  'A template web shop churning out identical sites',
                  'An AI hype agency bolting chatbots onto broken workflows',
                  'A slide-deck consultancy charging to state the obvious',
                  'A black-box vendor locking your business inside our tools',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#607089]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8">
          <SectionEyebrow label="Principles" />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {OPERATING_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-6"
              >
                <span className="font-mono text-[12px] text-[#1D54E8]">{item.number}</span>
                <h3 className="mt-3 font-display text-[18px] font-semibold text-[#071A3D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#42526B]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8">
          <SectionEyebrow label="Pune, Maharashtra, India" />
          <h2 className="mt-4 font-display text-[32px] font-semibold tracking-[-0.03em] text-[#071A3D] sm:text-[40px]">
            The people who build the work.
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {TEAM.map((member) => (
              <div key={member.name} className="group">
                <div className="aspect-square overflow-hidden rounded-2xl border border-[#E4E2DA] bg-[#ECEAE3]">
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
                <div className="mt-4 flex items-start justify-between gap-2">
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
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E2DA] bg-white text-[#42526B] transition-colors hover:border-[#071A3D] hover:text-[#071A3D]"
                    aria-label={`${member.name} on LinkedIn`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-[#42526B]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand onOpenBooking={onOpenBooking} />
    </div>
  );
}
