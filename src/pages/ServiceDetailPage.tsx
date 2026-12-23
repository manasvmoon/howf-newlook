import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { getServiceBySlug, SERVICES } from '../data/services';

interface ServiceDetailPageProps {
  onOpenBooking: () => void;
}

export function ServiceDetailPage({ onOpenBooking }: ServiceDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const normalizedSlug = slug === 'ai-automation' ? 'business-process-automation' : slug === 'crm' ? 'crm-engineering' : slug;
  const service = normalizedSlug ? getServiceBySlug(normalizedSlug) : undefined;

  if (!service) {
    return (
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-6 lg:px-8">
        <h1 className="font-display text-[36px] font-semibold text-[#071A3D]">
          Service not found
        </h1>
        <p className="mt-3 text-[#42526B]">
          That service page may have been renamed. Browse all seven current capabilities below.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 font-medium text-[#1D54E8] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Services
        </Link>
      </div>
    );
  }

  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="animate-enter">
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="bg-system-grid relative">
          <div className="relative mx-auto max-w-[1240px] px-5 py-14 md:px-6 lg:px-8 lg:py-20">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#42526B] transition-colors hover:text-[#071A3D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Services
            </Link>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <SectionEyebrow index={service.number} label={service.pillar} />
                <h1 className="mt-4 font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071A3D] sm:text-[52px]">
                  {service.title}
                </h1>
                <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-[#42526B]">
                  {service.overview}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4E2DA] bg-white p-6 lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                  Typical timeline
                </p>
                <p className="mt-1 font-display text-[17px] font-semibold text-[#071A3D]">
                  {service.timeline}
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                  Pricing approach
                </p>
                <p className="mt-1 text-[14.5px] text-[#071A3D]">{service.pricingNote}</p>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D54E8] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#1644C0]"
                >
                  Discuss {service.title}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                The problem we solve
              </p>
              <p className="mt-3 text-[16px] leading-relaxed text-[#071A3D]">
                {service.problemSolved}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                Who this is for
              </p>
              <p className="mt-3 text-[16px] leading-relaxed text-[#071A3D]">
                {service.whoFor}
              </p>
            </div>
          </div>

          <div className="mt-16">
            <SectionEyebrow label="Four capability pillars" />
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {service.pillars.map((pillar, i) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#E4E2DA] bg-white p-6"
                >
                  <span className="font-mono text-[12px] text-[#1D54E8]">0{i + 1}</span>
                  <h2 className="mt-2 font-display text-[20px] font-semibold text-[#071A3D]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#42526B]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#E4E2DA] pt-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[24px] font-semibold text-[#071A3D]">
                What you receive
              </h2>
              <ul className="mt-5 space-y-3 text-[15px] text-[#071A3D]">
                {service.deliverables.map((item) => (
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

            <div className="lg:col-span-6">
              <h2 className="font-display text-[24px] font-semibold text-[#071A3D]">
                Typical stack
              </h2>
              <p className="mt-2 text-[14.5px] text-[#42526B]">
                Standard, maintainable technologies your own team can read and extend.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#E4E2DA] bg-[#FAF9F6] px-3.5 py-1.5 font-mono text-[12px] text-[#071A3D]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8">
          <h2 className="font-display text-[22px] font-semibold text-[#071A3D]">
            Related capabilities
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="group flex flex-col rounded-2xl border border-[#E4E2DA] bg-white p-5 transition-colors hover:border-[#1D54E8]/50"
              >
                <p className="font-display text-[17px] font-semibold text-[#071A3D] group-hover:text-[#1D54E8]">
                  {item.title}
                </p>
                <p className="mt-1.5 flex-1 text-[13.5px] text-[#42526B]">{item.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-[#1D54E8]">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand
        onOpenBooking={onOpenBooking}
        heading={`Ready to talk about ${service.title}?`}
        description="Bring one real bottleneck or website goal to a 30-minute call. We'll tell you plainly whether a custom build makes sense and outline a clear starting scope."
      />
    </div>
  );
}
