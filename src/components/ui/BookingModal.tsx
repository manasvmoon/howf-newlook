import { useEffect, useState } from 'react';
import { X, ArrowUpRight, Clock, Video, Loader2 } from 'lucide-react';
import { SITE } from '../../data/site';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!open) {
      setLoaded(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A3D]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-[920px] flex-col overflow-hidden rounded-2xl border border-[#E4E2DA] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E2DA] bg-[#FAF9F6] px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#1D54E8]">
              Discovery Call · House of Workflow
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-display text-[20px] font-semibold text-[#071A3D]"
            >
              Book a 30-minute systems call with Jay Mahajan
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-4 text-[13px] text-[#42526B]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#607089]" aria-hidden="true" />
                30 minutes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Video className="h-3.5 w-3.5 text-[#607089]" aria-hidden="true" />
                Cal Video
              </span>
              <span>No slide deck. Practical diagnosis only.</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E4E2DA] bg-white text-[#42526B] transition-colors hover:border-[#071A3D] hover:text-[#071A3D]"
            aria-label="Close booking dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative flex-1 overflow-y-auto bg-white">
          {!loaded ? (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#FAF9F6] p-6 text-center">
              <Loader2 className="h-5 w-5 animate-spin text-[#1D54E8]" aria-hidden="true" />
              <p className="text-[14px] font-medium text-[#071A3D]">Loading live calendar...</p>
              <p className="max-w-xs text-[12.5px] text-[#607089]">
                If the embedded calendar is blocked by your browser, use the direct Cal.com link
                below.
              </p>
            </div>
          ) : null}
          <iframe
            src={SITE.calEmbedUrl}
            title="Schedule a 30-minute alignment call with Jay Mahajan"
            className="relative h-[540px] w-full border-0 bg-transparent md:h-[580px]"
            onLoad={() => setLoaded(true)}
            allow="camera; microphone; fullscreen"
          />
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-[#E4E2DA] bg-[#FAF9F6] px-6 py-3 text-[13px] text-[#42526B] sm:flex-row sm:items-center">
          <span>Prefer booking in a new tab? Open Cal.com directly.</span>
          <a
            href={SITE.calBookingUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#1D54E8] hover:underline"
          >
            Open Cal.com
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
