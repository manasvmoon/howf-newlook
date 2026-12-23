import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { SERVICE_PILLARS, SERVICES } from '../data/services';

interface ServicesPageProps {
  onOpenBooking: () => void;
}

const SERVICE_FAQS = [
  {
    question: 'How do we decide which service to start with?',
    answer:
      'Most engagements start with a 30-minute discovery call. If your bottleneck spans multiple areas — say a weak website plus manual lead follow-up — we sequence the highest-leverage piece first instead of bundling unnecessary scope.',
  },
  {
    question: 'Can you work alongside our existing developers?',
    answer:
      'Yes. We fit into your existing repositories, review workflows, and tools, and hand over readable documentation so your team never depends on us permanently.',
  },
  {
    question: 'What does a typical first engagement look like?',
    answer:
      'A clearly scoped fixed milestone running 2–6 weeks for websites and targeted automations, or phased milestones for custom internal software and multi-workflow builds.',
  },
];

export function ServicesPage({ onOpenBooking }: ServicesPageProps) {
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [people, setPeople] = useState(3);
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [rate, setRate] = useState(400); // INR/hr default or USD/hr

  const handleCurrencyChange = (next: 'INR' | 'USD') => {
    if (next === currency) return;
    setCurrency(next);
    setRate(next === 'INR' ? 400 : 25);
  };

  const estimate = useMemo(() => {
    const weeksPerYear = 50;
    const automatableShare = 0.6;
    const manualHoursYr = people * hoursPerWeek * weeksPerYear;
    const savedHoursYr = Math.round(manualHoursYr * automatableShare);
    const manualCostYr = manualHoursYr * rate;
    const annualValueSaved = savedHoursYr * rate;
    return { manualHoursYr, savedHoursYr, manualCostYr, annualValueSaved };
  }, [people, hoursPerWeek, rate]);

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="animate-enter">
      {/* Header */}
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="bg-system-grid relative">
          <div className="relative mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-24">
            <SectionEyebrow label="Services" />
            <h1 className="mt-5 max-w-3xl font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071A3D] sm:text-[52px]">
              Seven ways we remove repetitive work.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#42526B]">
              Every capability below exists to make your business clearer to buy from, faster to
              operate, and less dependent on manual busywork. We build systems that run — not
              decks proposing what you might build.
            </p>
          </div>
        </div>
      </section>

      {/* Consolidated Services Grouped by Pillar */}
      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] space-y-16 px-5 py-16 md:px-6 lg:px-8 lg:py-24">
          {SERVICE_PILLARS.map((pillar) => {
            const items = pillar.slugs
              .map((slug) => SERVICES.find((s) => s.slug === slug))
              .filter((s): s is NonNullable<typeof s> => Boolean(s));

            return (
              <div key={pillar.id}>
                <div className="flex flex-col justify-between gap-4 border-b border-[#E4E2DA] pb-6 md:flex-row md:items-end">
                  <div>
                    <span className="font-mono text-[12px] font-medium text-[#1D54E8]">
                      {pillar.number} / PILLAR
                    </span>
                    <h2 className="mt-2 font-display text-[28px] font-semibold tracking-[-0.025em] text-[#071A3D] sm:text-[32px]">
                      {pillar.title}
                    </h2>
                  </div>
                  <p className="max-w-md text-[15px] leading-relaxed text-[#42526B]">
                    {pillar.summary}
                  </p>
                </div>

                <div
                  className={`mt-6 grid gap-5 md:grid-cols-2 ${
                    items.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
                  }`}
                >
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="group flex flex-col rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-6 transition-colors hover:border-[#1D54E8]/50 hover:bg-white"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11.5px] text-[#607089]">
                          {service.number}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#607089] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D54E8]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 font-display text-[21px] font-semibold tracking-[-0.02em] text-[#071A3D] group-hover:text-[#1D54E8]">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] font-medium text-[#42526B]">
                        {service.tagline}
                      </p>
                      <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#42526B]">
                        {service.shortDesc}
                      </p>
                      <div className="mt-5 border-t border-[#E4E2DA] pt-4 font-mono text-[11px] text-[#607089]">
                        {service.timeline}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Honest Time & Value Estimator */}
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionEyebrow label="Illustrative estimator" />
              <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071A3D] sm:text-[38px]">
                Estimate the manual hours worth reclaiming.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#42526B]">
                Plug in rough numbers for one repetitive workflow inside your team. This model
                conservatively assumes 60% of repetitive steps can be automated or streamlined —
                every actual project is scoped on a diagnostic call before quoting.
              </p>

              <div className="mt-6 inline-flex rounded-full border border-[#E4E2DA] bg-white p-1">
                {(['INR', 'USD'] as const).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => handleCurrencyChange(curr)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-[12px] font-medium transition-colors ${
                      currency === curr
                        ? 'bg-[#071A3D] text-white'
                        : 'text-[#42526B] hover:text-[#071A3D]'
                    }`}
                  >
                    {curr === 'INR' ? 'INR (₹)' : 'USD ($)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E4E2DA] bg-white p-6 sm:p-8 lg:col-span-7">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between text-[14px]">
                    <label htmlFor="calc-people" className="font-medium text-[#071A3D]">
                      People touching this workflow
                    </label>
                    <span className="font-mono font-medium text-[#1D54E8]">{people}</span>
                  </div>
                  <input
                    id="calc-people"
                    type="range"
                    min={1}
                    max={25}
                    value={people}
                    onChange={(e) => setPeople(Number(e.target.value))}
                    className="howf-slider mt-3"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-[14px]">
                    <label htmlFor="calc-hours" className="font-medium text-[#071A3D]">
                      Repetitive hours per person / week
                    </label>
                    <span className="font-mono font-medium text-[#1D54E8]">
                      {hoursPerWeek} hrs
                    </span>
                  </div>
                  <input
                    id="calc-hours"
                    type="range"
                    min={2}
                    max={30}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    className="howf-slider mt-3"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-[14px]">
                    <label htmlFor="calc-rate" className="font-medium text-[#071A3D]">
                      Estimated hourly cost ({currency})
                    </label>
                    <span className="font-mono font-medium text-[#1D54E8]">
                      {formatMoney(rate)}/hr
                    </span>
                  </div>
                  <input
                    id="calc-rate"
                    type="range"
                    min={currency === 'INR' ? 150 : 10}
                    max={currency === 'INR' ? 3000 : 150}
                    step={currency === 'INR' ? 50 : 5}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="howf-slider mt-3"
                  />
                </div>
              </div>

              <div className="mt-8 grid gap-4 border-t border-[#E4E2DA] pt-6 sm:grid-cols-2">
                <div className="rounded-xl border border-[#C7D8FC] bg-[#EEF3FE] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#1D54E8]">
                    Estimated time returned / yr
                  </p>
                  <p className="mt-1 font-display text-[32px] font-semibold tracking-[-0.03em] text-[#071A3D]">
                    {estimate.savedHoursYr.toLocaleString()} hrs
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4E2DA] bg-[#FAF9F6] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#607089]">
                    Equivalent annual labor value
                  </p>
                  <p className="mt-1 font-display text-[32px] font-semibold tracking-[-0.03em] text-[#071A3D]">
                    {formatMoney(estimate.annualValueSaved)}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col items-start justify-between gap-3 text-[13px] text-[#607089] sm:flex-row sm:items-center">
                <span>
                  Current manual load: {estimate.manualHoursYr.toLocaleString()} hrs/yr (
                  {formatMoney(estimate.manualCostYr)}). Illustrative only, not a quote.
                </span>
                <Link
                  to="/contact"
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-[#1D54E8] hover:underline"
                >
                  Scope your workflow
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Method Comparison */}
      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <SectionEyebrow label="The honest comparison" />
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071A3D] sm:text-[40px]">
              Adding headcount is not the only way to add capacity.
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#E4E2DA]">
            <table className="w-full min-w-[600px] border-collapse text-left text-[14.5px]">
              <thead className="border-b border-[#E4E2DA] bg-[#FAF9F6] font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                <tr>
                  <th className="px-6 py-4 font-medium">Dimension</th>
                  <th className="px-6 py-4 font-medium">Adding manual headcount</th>
                  <th className="px-6 py-4 font-medium text-[#1D54E8]">Engineered system</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E2DA] bg-white">
                <tr>
                  <td className="px-6 py-4 font-medium text-[#071A3D]">Consistency</td>
                  <td className="px-6 py-4 text-[#42526B]">
                    Varies by shift, load, and individual habits
                  </td>
                  <td className="px-6 py-4 text-[#071A3D]">
                    Same documented rules executed on every trigger
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-[#071A3D]">Audit trail</td>
                  <td className="px-6 py-4 text-[#42526B]">
                    Scattered across emails, chats, and memory
                  </td>
                  <td className="px-6 py-4 text-[#071A3D]">
                    Structured logs for every run and exception
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-[#071A3D]">Response speed</td>
                  <td className="px-6 py-4 text-[#42526B]">Limited by working hours and queues</td>
                  <td className="px-6 py-4 text-[#071A3D]">
                    Immediate intake and routing around the clock
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-[#071A3D]">Edge-case judgment</td>
                  <td className="px-6 py-4 text-[#42526B]">Where human judgment shines</td>
                  <td className="px-6 py-4 text-[#071A3D]">
                    Escalated straight to your team with context attached
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-[#071A3D]">Knowledge retention</td>
                  <td className="px-6 py-4 text-[#42526B]">Walks out when someone leaves</td>
                  <td className="px-6 py-4 text-[#071A3D]">
                    Lives in readable code and plain-English runbooks
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-display text-[24px] font-semibold text-[#071A3D]">
                Service questions
              </h3>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={SERVICE_FAQS} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBand onOpenBooking={onOpenBooking} />
    </div>
  );
}
