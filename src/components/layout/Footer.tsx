import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { SITE } from '../../data/site';

interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="border-t border-[#E4E2DA] bg-white">
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-[#071A3D]">
              <img
                src={SITE.logo}
                alt="House of Workflow mark"
                width={28}
                height={28}
                className="h-7 w-7 rounded-md object-contain"
              />
              <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">
                House of Workflow
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#42526B]">
              We build the websites, internal software, and AI automations that let modern
              businesses run with less repetitive human effort.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-[14px] text-[#42526B]">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex w-fit items-center gap-2 text-[#071A3D] transition-colors hover:text-[#1D54E8]"
              >
                <Mail className="h-4 w-4 text-[#607089]" aria-hidden="true" />
                {SITE.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#607089]" aria-hidden="true" />
                {SITE.location}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#607089]">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link to="/services" className="text-[#42526B] transition-colors hover:text-[#071A3D]">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/work" className="text-[#42526B] transition-colors hover:text-[#071A3D]">
                    Work
                  </Link>
                </li>
                <li>
                  <Link to="/process" className="text-[#42526B] transition-colors hover:text-[#071A3D]">
                    Process
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-[#42526B] transition-colors hover:text-[#071A3D]">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/notes" className="text-[#42526B] transition-colors hover:text-[#071A3D]">
                    Notes
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#607089]">
                Start Here
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="cursor-pointer text-[#42526B] transition-colors hover:text-[#1D54E8]"
                  >
                    Book a Discovery Call
                  </button>
                </li>
                <li>
                  <Link to="/demo" className="text-[#42526B] transition-colors hover:text-[#071A3D]">
                    AI Voice Demo
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-[#42526B] transition-colors hover:text-[#071A3D]">
                    Send an Enquiry
                  </Link>
                </li>
                <li>
                  <Link to="/#faq" className="text-[#42526B] transition-colors hover:text-[#071A3D]">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#607089]">
                Connect
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a
                    href={SITE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#42526B] transition-colors hover:text-[#071A3D]"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.socials.x}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#42526B] transition-colors hover:text-[#071A3D]"
                  >
                    X (Twitter)
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#42526B] transition-colors hover:text-[#071A3D]"
                  >
                    Instagram
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#E4E2DA] pt-6 text-[13px] text-[#607089] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 House of Workflow. All rights reserved.</p>
          <p>Websites, custom software, and AI automation systems.</p>
        </div>
      </div>
    </footer>
  );
}
