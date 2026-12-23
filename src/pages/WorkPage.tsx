import { useState } from 'react';
import { SectionEyebrow } from '../components/ui/SectionEyebrow';
import { ProjectCard } from '../components/ui/ProjectCard';
import { FinalCtaBand } from '../components/sections/FinalCtaBand';
import { FLAGSHIP_PROJECTS, PROTOTYPE_PROJECTS } from '../data/projects';

interface WorkPageProps {
  onOpenBooking: () => void;
}

type Filter = 'all' | 'flagship' | 'prototype';

export function WorkPage({ onOpenBooking }: WorkPageProps) {
  const [filter, setFilter] = useState<Filter>('all');

  const showFlagship = filter === 'all' || filter === 'flagship';
  const showPrototypes = filter === 'all' || filter === 'prototype';

  return (
    <div className="animate-enter">
      <section className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
        <div className="bg-system-grid relative">
          <div className="relative mx-auto max-w-[1240px] px-5 py-16 md:px-6 lg:px-8 lg:py-24">
            <SectionEyebrow label="Work & showcases" />
            <h1 className="mt-5 max-w-3xl font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#071A3D] sm:text-[52px]">
              Websites built for clarity, craft, and conversion.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#42526B]">
              We label our portfolio honestly. Explore our four flagship builds alongside four
              industry concept prototypes demonstrating how different businesses require different
              UX decisions.
            </p>

            <div className="mt-8 inline-flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'All (8)' },
                  { id: 'flagship', label: 'Flagship Builds (4)' },
                  { id: 'prototype', label: 'Concept Prototypes (4)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                    filter === tab.id
                      ? 'bg-[#071A3D] text-white'
                      : 'border border-[#CFC9BD] bg-white text-[#42526B] hover:border-[#071A3D] hover:text-[#071A3D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] space-y-20 px-5 py-16 md:px-6 lg:px-8 lg:py-20">
          {showFlagship ? (
            <div>
              <div className="mb-8 border-b border-[#E4E2DA] pb-5">
                <h2 className="font-display text-[26px] font-semibold text-[#071A3D]">
                  Flagship Builds
                </h2>
                <p className="mt-1.5 text-[15px] text-[#42526B]">
                  Full custom web showcases across real estate, hospitality, artisanal e-commerce,
                  and B2B trade — each available as a live interactive preview.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {FLAGSHIP_PROJECTS.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          ) : null}

          {showPrototypes ? (
            <div>
              <div className="mb-8 border-b border-[#E4E2DA] pb-5">
                <h2 className="font-display text-[26px] font-semibold text-[#071A3D]">
                  Industry Concept Prototypes
                </h2>
                <p className="mt-1.5 text-[15px] text-[#42526B]">
                  Speculative redesign concepts illustrating how we adapt structure, tone, and
                  conversion flows for local services, real estate advisory, accounting, and legal
                  practices.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {PROTOTYPE_PROJECTS.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <FinalCtaBand
        onOpenBooking={onOpenBooking}
        heading="Want your website or workflow scoped next?"
        secondaryTo="/services"
        secondaryLabel="Explore Services"
      />
    </div>
  );
}
