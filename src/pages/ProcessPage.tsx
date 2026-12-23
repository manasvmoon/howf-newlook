import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { PROCESS_STAGES, OPERATING_PRINCIPLES, RISKS_MITIGATED } from '../data/process';
import { Check, Shield } from 'lucide-react';

interface ProcessPageProps {
  onOpenBooking: () => void;
}

export function ProcessPage({ onOpenBooking }: ProcessPageProps) {
  return (
    <div className="animate-enter">
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="bg-system-grid relative">
          <div className="relative mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-24">
            <SectionEyebrow label="Delivery process" />
            <h1 className="mt-5 max-w-3xl font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071A3D] sm:text-[52px]">
              Six stages. One accountable plan. No surprises at cutover.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#42526B]">
              Custom websites move through a condensed version of this plan in 2–4 weeks. Larger
              automation and internal software engagements follow all six stages so nothing breaks
              live customer work.
            </p>
          </div>
        </div>
      </section>

      {/* Six Stages */}
      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-24">
          <div className="divide-y divide-[#E4E2DA] overflow-hidden rounded-2xl border border-[#E4E2DA]">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="grid gap-6 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[13px] font-medium text-[#1D54E8]">
                      {stage.number}
                    </span>
                    <span className="rounded-full bg-[#F2F1EC] px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#42526B]">
                      {stage.window}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-[26px] font-semibold tracking-[-0.025em] text-[#071A3D]">
                    {stage.phase}
                  </h2>
                  <p className="mt-2 font-medium text-[#1D54E8]">{stage.promise}</p>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-[15px] leading-relaxed text-[#42526B]">
                    {stage.description}
                  </p>
                  <div className="mt-4 rounded-xl border border-[#E4E2DA] bg-[#FAF9F6] p-3.5 text-[13.5px]">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#607089]">
                      What you do
                    </span>
                    <p className="mt-1 text-[#071A3D]">{stage.clientRole}</p>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                    Deliverables
                  </p>
                  <ul className="mt-3 space-y-2.5 text-[14.5px] text-[#071A3D]">
                    {stage.deliverables.map((item) => (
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8">
          <SectionEyebrow label="Operating principles" />
          <h2 className="mt-4 max-w-2xl font-display text-[32px] font-semibold tracking-[-0.03em] text-[#071A3D] sm:text-[40px]">
            How we keep systems boring and reliable.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {OPERATING_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="rounded-2xl border border-[#E4E2DA] bg-white p-7"
              >
                <span className="font-mono text-[12px] text-[#1D54E8]">{principle.number}</span>
                <h3 className="mt-3 font-display text-[21px] font-semibold text-[#071A3D]">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#42526B]">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risks & Mitigations */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8">
          <SectionEyebrow label="Risk management" />
          <h2 className="mt-4 max-w-2xl font-display text-[32px] font-semibold tracking-[-0.03em] text-[#071A3D] sm:text-[40px]">
            What could go wrong — and how we prevent it.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {RISKS_MITIGATED.map((item) => (
              <div
                key={item.risk}
                className="flex gap-4 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-6"
              >
                <Shield
                  className="mt-1 h-5 w-5 shrink-0 text-[#1D54E8]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-[18px] font-semibold text-[#071A3D]">
                    {item.risk}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#42526B]">
                    {item.mitigation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand
        onOpenBooking={onOpenBooking}
        heading="Start with stage 01: a practical 30-minute call."
        secondaryTo="/services"
        secondaryLabel="Browse Capabilities"
      />
    </div>
  );
}
