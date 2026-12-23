import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SectionEyebrow } from '../ui/SectionEyebrow';

interface FinalCtaBandProps {
  onOpenBooking: () => void;
  eyebrow?: string;
  heading?: string;
  description?: string;
  secondaryTo?: string;
  secondaryLabel?: string;
}

export function FinalCtaBand({
  onOpenBooking,
  eyebrow = 'Next step',
  heading = "Let's find the work your team should stop doing.",
  description = 'A 30-minute discovery call. We bring questions about your process, not a slide deck about ours. You leave with two or three concrete automation candidates — whether or not you hire us.',
  secondaryTo = '/work',
  secondaryLabel = 'Explore our work',
}: FinalCtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-[#071A3D] text-white">
      <div className="bg-system-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#1D54E8]/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1240px] px-5 py-20 md:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <SectionEyebrow label={eyebrow} tone="dark" />
          <h2 className="mt-5 font-display text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[48px]">
            {heading}
          </h2>
          <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-blue-100/85">
            {description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#071A3D] transition-colors hover:bg-blue-50"
            >
              Book a Discovery Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              to={secondaryTo}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-[15px] font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
            >
              {secondaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-blue-200/70">
            Replies from a founder within one business day · Pune, India
          </p>
        </div>
      </div>
    </section>
  );
}
