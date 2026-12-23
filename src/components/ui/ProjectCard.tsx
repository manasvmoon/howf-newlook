import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isFlagship = project.kind === 'flagship';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E2DA] bg-white transition-colors duration-200 hover:border-[#CFC9BD]">
      <Link
        to={`/work/${project.slug}`}
        className={`relative block aspect-[16/10] overflow-hidden border-b border-[#E4E2DA] ${
          isFlagship ? 'bg-[#F2F1EC] p-2.5 sm:p-3' : 'bg-[#F2F1EC]'
        }`}
        aria-label={`View ${project.title} case study`}
      >
        <img
          src={project.image}
          alt={`${project.title} — ${project.industry} web experience`}
          loading="lazy"
          className={
            isFlagship
              ? 'h-full w-full rounded-lg border border-[#E4E2DA] bg-white object-contain shadow-[0_2px_10px_rgba(7,26,61,0.06)] transition-transform duration-500 ease-out group-hover:scale-[1.015]'
              : 'h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-out group-hover:scale-[1.025]'
          }
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#607089]">
            {project.number} / {project.industry}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] ${
              isFlagship
                ? 'bg-[#071A3D] text-white'
                : 'border border-[#E4E2DA] bg-[#FAF9F6] text-[#42526B]'
            }`}
          >
            {isFlagship ? 'Flagship Build' : 'Concept Prototype'}
          </span>
        </div>

        <h3 className="mt-3 font-display text-[22px] font-semibold tracking-[-0.02em] text-[#071A3D]">
          <Link to={`/work/${project.slug}`} className="transition-colors hover:text-[#1D54E8]">
            {project.title}
          </Link>
        </h3>
        <p className="mt-0.5 font-mono text-[11px] text-[#607089]">{project.location}</p>

        <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-[#42526B]">
          {project.shortDesc}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#E4E2DA] pt-4 text-[13.5px]">
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-medium text-[#071A3D] transition-colors hover:text-[#1D54E8]"
          >
            View Case Study
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#42526B] transition-colors hover:text-[#071A3D]"
            aria-label={`Open live preview of ${project.title} in a new tab`}
          >
            Live preview
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
