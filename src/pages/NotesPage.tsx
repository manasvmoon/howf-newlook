import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { NOTES, NOTE_CATEGORIES } from '../data/notes';

interface NotesPageProps {
  onOpenBooking: () => void;
}

export function NotesPage({ onOpenBooking }: NotesPageProps) {
  const [category, setCategory] = useState<(typeof NOTE_CATEGORIES)[number]>('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const visibleNotes =
    category === 'All' ? NOTES : NOTES.filter((note) => note.category === category);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="animate-enter">
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="bg-system-grid relative">
          <div className="relative mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-24">
            <SectionEyebrow label="Engineering notes" />
            <h1 className="mt-5 max-w-3xl font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071A3D] sm:text-[52px]">
              Field notes on building reliable systems.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#42526B]">
              Short, opinionated essays from the House of Workflow team on automation design,
              AI guardrails, CRMs, and shipping software without unnecessary noise.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {NOTE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors ${
                    category === cat
                      ? 'bg-[#071A3D] text-white'
                      : 'border border-[#CFC9BD] bg-white text-[#42526B] hover:border-[#071A3D] hover:text-[#071A3D]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-20">
          <div className="divide-y divide-[#E4E2DA] border-y border-[#E4E2DA]">
            {visibleNotes.map((note) => (
              <article
                key={note.slug}
                className="group grid gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <div className="flex items-center gap-3 font-mono text-[11.5px] text-[#607089] lg:col-span-3">
                  <span className="rounded-full bg-[#EEF3FE] px-2.5 py-0.5 text-[#1D54E8]">
                    {note.category}
                  </span>
                  <span>{note.readTime}</span>
                </div>

                <div className="lg:col-span-7">
                  <h2 className="font-display text-[24px] font-semibold leading-snug tracking-[-0.02em] text-[#071A3D] transition-colors group-hover:text-[#1D54E8]">
                    <Link to={`/notes/${note.slug}`}>{note.title}</Link>
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#42526B]">
                    {note.excerpt}
                  </p>
                  <p className="mt-3 text-[13px] text-[#607089]">
                    {note.date} · {note.author}
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    to={`/notes/${note.slug}`}
                    className="inline-flex items-center gap-1 text-[14px] font-medium text-[#1D54E8] hover:underline"
                  >
                    Read
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Single clean newsletter form */}
          <div className="mt-16 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionEyebrow label="Email dispatch" />
                <h2 className="mt-3 font-display text-[26px] font-semibold tracking-[-0.025em] text-[#071A3D]">
                  Get new systems notes by email.
                </h2>
                <p className="mt-2 text-[15px] text-[#42526B]">
                  Occasional breakdowns and frameworks on simplifying operations. No spam, no
                  filler sequences.
                </p>
              </div>
              <div className="lg:col-span-5">
                {subscribed ? (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#C7D8FC] bg-white p-4 text-[14px] text-[#071A3D]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1D54E8]"
                      aria-hidden="true"
                    />
                    <p>
                      Demo signup recorded locally. Connect your email provider endpoint before
                      publishing live.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <input
                        id="newsletter-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="you@company.com"
                        className="h-11 flex-1 rounded-full border border-[#CFC9BD] bg-white px-4 text-[14.5px] text-[#071A3D] placeholder:text-[#607089] focus:border-[#1D54E8] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#1D54E8] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#1644C0]"
                      >
                        Subscribe
                      </button>
                    </div>
                    {error ? <p className="pl-2 text-[13px] text-red-700">{error}</p> : null}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBand onOpenBooking={onOpenBooking} />
    </div>
  );
}
