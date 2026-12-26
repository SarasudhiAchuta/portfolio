import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="border-b border-teal/80 bg-ocean py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-mint">
                Project Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-snow">
                Case Studies &amp; Live Repositories
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-mist sm:text-base">
                Filter by engineering focus and select any project card to inspect the problem,
                architecture solution, and GitHub source.
              </p>
            </div>

            {/* Role / Category Filter Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-emerald to-mint text-ocean-deep shadow-md shadow-mint/20'
                        : 'border border-teal bg-ocean-deep/70 text-mist hover:border-emerald hover:text-mint'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 110}>
              <article
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-teal bg-ocean-deep/75 p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-mint/65 hover:shadow-xl hover:shadow-mint/10"
              >
                <div>
                  {/* Editorial Showcase Header */}
                  <div
                    className={`mb-5 flex h-40 flex-col justify-between rounded-xl border border-emerald/35 bg-gradient-to-br ${project.accentGradient} p-4 transition duration-300 group-hover:scale-[1.01] group-hover:border-mint/60`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${project.badgeColor}`}
                      >
                        {project.category}
                      </span>
                      <span className="text-xs font-bold text-mint">
                        {project.number}
                      </span>
                    </div>
                    <div>
                      <p className="text-base font-bold text-snow">{project.title}</p>
                      <p className="mt-0.5 text-xs font-medium text-mist">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-mist">
                    {project.shortSummary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-teal bg-teal/55 px-2.5 py-1 text-[11px] font-semibold text-mint"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-teal pt-4 text-xs font-bold text-mint">
                  <span>View case study</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
