import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { getProjectBySlug, PROJECTS } from '../data/projects';

interface ProjectDetailPageProps {
  onOpenBooking: () => void;
}

export function ProjectDetailPage({ onOpenBooking }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-6 lg:px-8">
        <h1 className="font-display text-[36px] font-semibold text-[#071A3D]">
          Project not found
        </h1>
        <Link
          to="/work"
          className="mt-6 inline-flex items-center gap-2 font-medium text-[#1D54E8] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Work
        </Link>
      </div>
    );
  }

  const nextProject =
    PROJECTS[(PROJECTS.findIndex((p) => p.slug === project.slug) + 1) % PROJECTS.length];

  return (
    <div className="animate-enter">
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-6 lg:px-8 lg:py-20">
          <Link
            to="/work"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#42526B] hover:text-[#071A3D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Work
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionEyebrow
                index={project.number}
                label={`${project.industry} · ${
                  project.kind === 'flagship' ? 'Flagship Build' : 'Concept Prototype'
                }`}
              />
              <h1 className="mt-4 font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071A3D] sm:text-[52px]">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[19px] leading-relaxed text-[#42526B]">
                {project.headline}
              </p>
            </div>
            <div className="flex flex-col gap-2 lg:col-span-4 lg:items-end">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-[#1D54E8] px-6 text-[14.5px] font-medium text-white transition-colors hover:bg-[#1644C0]"
              >
                Open Live Preview
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="text-[12.5px] text-[#607089]">
                {project.clientLabel} · {project.location}
              </p>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#E4E2DA] bg-[#F2F1EC] p-2.5 sm:p-4">
            <img
              src={project.image}
              alt={`${project.title} full showcase`}
              className={
                project.kind === 'flagship'
                  ? 'mx-auto max-h-[680px] w-full rounded-xl border border-[#E4E2DA] bg-white object-contain'
                  : 'aspect-[16/10] w-full rounded-xl object-cover object-[50%_20%]'
              }
            />
          </div>
        </div>
      </section>

      <section className="border-b border-[#E4E2DA] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#1D54E8]">
                  Problem
                </h2>
                <p className="mt-3 text-[17px] leading-relaxed text-[#071A3D]">
                  {project.problem}
                </p>
              </div>
              <div>
                <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#1D54E8]">
                  Approach
                </h2>
                <p className="mt-3 text-[17px] leading-relaxed text-[#071A3D]">
                  {project.approach}
                </p>
              </div>
              <div>
                <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#1D54E8]">
                  Key design &amp; UX decisions
                </h2>
                <ul className="mt-4 space-y-3 text-[15.5px] text-[#071A3D]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#1D54E8]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F6] p-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                  Scope
                </h2>
                <ul className="mt-3 space-y-2 text-[14.5px] text-[#071A3D]">
                  {project.scope.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>

                <h2 className="mt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                  Deliverables
                </h2>
                <ul className="mt-3 space-y-2 text-[14.5px] text-[#42526B]">
                  {project.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>

                {project.kind === 'prototype' ? (
                  <p className="mt-6 border-t border-[#E4E2DA] pt-4 text-[12.5px] leading-relaxed text-[#607089]">
                    Note: This is an industry concept prototype built by House of Workflow to
                    demonstrate conversion-led UX architecture.
                  </p>
                ) : null}
              </div>

              <Link
                to={`/work/${nextProject.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E4E2DA] bg-white p-5 transition-colors hover:border-[#1D54E8]/50"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
                    Next showcase
                  </p>
                  <p className="mt-1 font-display text-[19px] font-semibold text-[#071A3D] group-hover:text-[#1D54E8]">
                    {nextProject.title}
                  </p>
                  <p className="text-[13.5px] text-[#42526B]">{nextProject.industry}</p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#607089] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D54E8]"
                  aria-hidden="true"
                />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <FinalCtaBand onOpenBooking={onOpenBooking} />
    </div>
  );
}
