import { useState, type FormEvent } from 'react';
import {
  Mail,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Loader2,
} from 'lucide-react';
import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { SITE, CONTACT_FAQS } from '../data/site';

export function ContactPage() {
  const [mode, setMode] = useState<'form' | 'calendar'>('form');
  const [calLoaded, setCalLoaded] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('AI Automation & Workflow Systems');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@') || !message.trim()) {
      setError('Please fill in your name, a valid email address, and a short description of what you need.');
      return;
    }
    if (!consent) {
      setError('Please confirm we may reply to your inquiry.');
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
            <SectionEyebrow label="Contact" />
            <h1 className="mt-5 max-w-3xl font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071A3D] sm:text-[52px]">
              Tell us about the work your team shouldn&apos;t be doing.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#42526B]">
              Send a short note below or pick a 30-minute time slot directly on Jay&apos;s
              calendar. A founder or engineer responds within one business day.
            </p>

            <div className="mt-8 inline-flex rounded-full border border-[#E4E2DA] bg-white p-1">
              <button
                type="button"
                onClick={() => setMode('form')}
                className={`cursor-pointer rounded-full px-5 py-2 text-[13.5px] font-medium transition-colors ${
                  mode === 'form'
                    ? 'bg-[#071A3D] text-white'
                    : 'text-[#42526B] hover:text-[#071A3D]'
                }`}
              >
                Send an Enquiry
              </button>
              <button
                type="button"
                onClick={() => setMode('calendar')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-[13.5px] font-medium transition-colors ${
                  mode === 'calendar'
                    ? 'bg-[#071A3D] text-white'
                    : 'text-[#42526B] hover:text-[#071A3D]'
                }`}
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Book a Call (Cal.com)
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 md:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            {mode === 'form' ? (
              <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-6 sm:p-8">
                {submitted ? (
                  <div className="space-y-3 py-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EEF3FE] text-[#1D54E8]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="font-display text-[24px] font-semibold text-[#071A3D]">
                      Message captured in preview mode
                    </h2>
                    <p className="text-[15px] leading-relaxed text-[#42526B]">
                      This local rebuild validated your form without sending data externally. In
                      production, wire this submit handler to your backend/Turnstile endpoint — or
                      email{' '}
                      <a
                        href={`mailto:${SITE.email}`}
                        className="font-medium text-[#1D54E8] underline"
                      >
                        {SITE.email}
                      </a>{' '}
                      directly right now.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setEmail('');
                        setMessage('');
                        setConsent(false);
                      }}
                      className="mt-2 cursor-pointer text-[14px] font-medium text-[#1D54E8] hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#42526B]"
                        >
                          Full name *
                        </label>
                        <input
                          id="contact-name"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 h-11 w-full rounded-xl border border-[#CFC9BD] bg-white px-3.5 text-[14.5px] text-[#071A3D] placeholder:text-[#607089] focus:border-[#1D54E8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#42526B]"
                        >
                          Email address *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="mt-1.5 h-11 w-full rounded-xl border border-[#CFC9BD] bg-white px-3.5 text-[14.5px] text-[#071A3D] placeholder:text-[#607089] focus:border-[#1D54E8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#42526B]"
                      >
                        What are you looking to build?
                      </label>
                      <div className="relative mt-1.5">
                        <select
                          id="contact-service"
                          name="service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="h-11 w-full appearance-none rounded-xl border border-[#CFC9BD] bg-white pl-3.5 pr-10 text-[14.5px] text-[#071A3D] focus:border-[#1D54E8] focus:outline-none"
                        >
                          <option>Web Development &amp; Custom Apps</option>
                          <option>AI Automation &amp; Workflow Systems</option>
                          <option>Both Website &amp; Automation Bundle</option>
                          <option>CRM or GTM Engineering</option>
                          <option>Not sure yet — needs diagnostic</option>
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#607089]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#42526B]"
                      >
                        Workflow or project brief *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Briefly describe what feels slow, manual, or broken today."
                        className="mt-1.5 w-full rounded-xl border border-[#CFC9BD] bg-white p-3.5 text-[14.5px] text-[#071A3D] placeholder:text-[#607089] focus:border-[#1D54E8] focus:outline-none"
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-2.5 text-[13.5px] text-[#42526B]">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-[#CFC9BD] accent-[#1D54E8]"
                      />
                      <span>
                        I agree to be contacted by House of Workflow regarding this enquiry.
                      </span>
                    </label>

                    {error ? <p className="text-[13.5px] text-red-700">{error}</p> : null}

                    <button
                      type="submit"
                      className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-[#1D54E8] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#1644C0] sm:w-auto sm:px-8"
                    >
                      Send Enquiry
                    </button>
                    <p className="text-[12.5px] text-[#607089]">
                      No obligation. Replies within one business day.
                    </p>
                  </form>
                )}
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-2xl border border-[#E4E2DA] bg-white">
                {!calLoaded ? (
                  <div className="pointer-events-none absolute inset-x-0 top-0 bottom-12 flex flex-col items-center justify-center gap-3 bg-[#FAF9F6] p-6 text-center">
                    <Loader2 className="h-5 w-5 animate-spin text-[#1D54E8]" aria-hidden="true" />
                    <p className="text-[14px] font-medium text-[#071A3D]">
                      Loading live calendar...
                    </p>
                    <p className="max-w-xs text-[12.5px] text-[#607089]">
                      If the embed is blocked by your browser, use the direct Cal.com link below.
                    </p>
                  </div>
                ) : null}
                <iframe
                  src={SITE.calEmbedUrl}
                  title="Schedule a 30-minute discovery call with Jay Mahajan"
                  className="relative h-[620px] w-full border-0 bg-transparent"
                  onLoad={() => setCalLoaded(true)}
                  allow="camera; microphone; fullscreen"
                />
                <div className="flex items-center justify-between border-t border-[#E4E2DA] bg-[#FAF9F6] px-5 py-3 text-[13px] text-[#42526B]">
                  <span>Prefer opening in a separate tab?</span>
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
            )}
          </div>

          <aside className="space-y-8 lg:col-span-5">
            <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-7">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                Direct contact
              </h2>
              <div className="mt-5 space-y-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 text-[16px] font-medium text-[#071A3D] transition-colors hover:text-[#1D54E8]"
                >
                  <Mail className="h-5 w-5 text-[#1D54E8]" aria-hidden="true" />
                  {SITE.email}
                </a>
                <div className="flex items-center gap-3 text-[15px] text-[#42526B]">
                  <MapPin className="h-5 w-5 text-[#607089]" aria-hidden="true" />
                  {SITE.location}
                </div>
              </div>

              <div className="mt-8 border-t border-[#E4E2DA] pt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                  What happens next
                </h3>
                <ol className="mt-4 space-y-2.5 text-[14px] text-[#42526B]">
                  <li>1. A founder reads your note and replies within one business day.</li>
                  <li>2. We run a focused 30-minute call about your actual workflow.</li>
                  <li>3. You leave with clear next steps and a written starting scope.</li>
                </ol>
              </div>
            </div>

            <div>
              <h2 className="mb-4 font-display text-[22px] font-semibold text-[#071A3D]">
                Quick answers
              </h2>
              <FaqAccordion items={CONTACT_FAQS} defaultOpenIndex={0} />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
