import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE } from '../../data/site';

interface NavbarProps {
  onOpenBooking: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E4E2DA] bg-[#FAF9F6]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-[#FAF9F6]'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 md:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[#071A3D] transition-opacity hover:opacity-85"
          aria-label="House of Workflow home"
        >
          <img
            src={SITE.logo}
            alt="House of Workflow mark"
            width={28}
            height={28}
            className="h-7 w-7 rounded-md object-contain"
          />
          <span className="font-display text-[16px] font-semibold tracking-[-0.02em]">
            House of Workflow
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 text-[14px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#071A3D] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#1D54E8]'
                    : 'text-[#42526B] hover:text-[#071A3D]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/demo"
            className="inline-flex h-10 items-center gap-1 rounded-full border border-[#CFC9BD] bg-white px-4 text-[13.5px] font-medium text-[#071A3D] transition-colors duration-150 hover:border-[#071A3D] hover:bg-[#F2F1EC]"
          >
            Live Demo
          </Link>
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#1D54E8] px-5 text-[13.5px] font-medium text-white transition-all duration-150 hover:bg-[#1644C0] active:scale-[0.99]"
          >
            Book a Call
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E4E2DA] bg-white text-[#071A3D] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-x-0 top-[72px] bottom-0 z-50 overflow-y-auto border-t border-[#E4E2DA] bg-[#FAF9F6] px-5 py-6 lg:hidden">
          <nav className="flex flex-col divide-y divide-[#E4E2DA]" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-4 font-display text-[20px] font-medium tracking-[-0.02em] ${
                    isActive ? 'text-[#1D54E8]' : 'text-[#071A3D]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `py-4 font-display text-[20px] font-medium tracking-[-0.02em] ${
                  isActive ? 'text-[#1D54E8]' : 'text-[#071A3D]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D54E8] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#1644C0]"
            >
              Book a Discovery Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              to="/demo"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-[#CFC9BD] bg-white px-6 text-[15px] font-medium text-[#071A3D] transition-colors hover:bg-[#F2F1EC]"
            >
              Try AI Voice Demo
            </Link>
          </div>

          <div className="mt-10 border-t border-[#E4E2DA] pt-6 text-[13px] text-[#42526B]">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
              Direct Contact
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-2 block font-medium text-[#071A3D] underline-offset-4 hover:underline"
            >
              {SITE.email}
            </a>
            <p className="mt-1">{SITE.location}</p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
