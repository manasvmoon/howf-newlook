import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { getNoteBySlug, NOTES } from '../data/notes';

interface NoteDetailPageProps {
  onOpenBooking: () => void;
}

export function NoteDetailPage({ onOpenBooking }: NoteDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const note = slug ? getNoteBySlug(slug) : undefined;

  if (!note) {
    return (
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-6 lg:px-8">
        <h1 className="font-display text-[36px] font-semibold text-[#071A3D]">Note not found</h1>
        <Link
          to="/notes"
          className="mt-6 inline-flex items-center gap-2 font-medium text-[#1D54E8] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Notes
        </Link>
      </div>
    );
  }

  const nextNote = NOTES[(NOTES.findIndex((n) => n.slug === note.slug) + 1) % NOTES.length];

  return (
    <div className="animate-enter">
      <article className="bg-white">
        <header className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
          <div className="mx-auto max-w-3xl px-5 py-14 md:px-6 lg:py-20">
            <Link
              to="/notes"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#42526B] hover:text-[#071A3D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Notes
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[11.5px] text-[#607089]">
              <span className="rounded-full bg-[#EEF3FE] px-2.5 py-0.5 text-[#1D54E8]">
                {note.category}
              </span>
              <span>{note.date}</span>
              <span>·</span>
              <span>{note.readTime}</span>
            </div>

            <h1 className="mt-5 font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#071A3D] sm:text-[44px]">
              {note.title}
            </h1>
            <p className="mt-4 text-[18px] leading-relaxed text-[#42526B]">{note.excerpt}</p>
            <p className="mt-5 text-[14px] font-medium text-[#071A3D]">By {note.author}</p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl space-y-10 px-5 py-14 md:px-6 lg:py-16">
          {note.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#071A3D]">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-[16.5px] leading-[1.75] text-[#42526B]">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          <div className="border-t border-[#E4E2DA] pt-8">
            <Link
              to={`/notes/${nextNote.slug}`}
              className="group inline-flex flex-col gap-1"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                Next note
              </span>
              <span className="inline-flex items-center gap-2 font-display text-[20px] font-semibold text-[#071A3D] group-hover:text-[#1D54E8]">
                {nextNote.title}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </article>

      <FinalCtaBand onOpenBooking={onOpenBooking} />
    </div>
  );
}
