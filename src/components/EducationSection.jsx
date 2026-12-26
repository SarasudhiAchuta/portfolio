import { BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import Reveal from './Reveal';

const EDU_THEMES = [
  {
    surface: 'bg-forest-deep/75 border-jade/45',
    bar: 'bg-gradient-to-r from-icemint via-seafoam to-jade',
    icon: 'border-seafoam/40 bg-forest/90 text-icemint',
    dot: 'bg-seafoam',
    hover: 'hover:border-seafoam/70 hover:shadow-jade/20',
  },
  {
    surface: 'bg-jade/15 border-jade/55',
    bar: 'bg-gradient-to-r from-seafoam via-jade to-seafoam',
    icon: 'border-jade/60 bg-forest-deep/85 text-seafoam',
    dot: 'bg-icemint',
    hover: 'hover:border-icemint/60 hover:shadow-jade/20',
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-jade/40 bg-forest py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-seafoam">
              Academic Background
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-icemint">
              Education
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-seafoam sm:text-base">
              Academic foundation supporting cloud engineering, software architecture, and modern web development.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {EDUCATION.map((item, index) => {
            const theme = EDU_THEMES[index % EDU_THEMES.length];
            return (
              <Reveal key={item.id} delay={index * 120}>
                <article
                  className={`flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 shadow-lg transition duration-300 hover:-translate-y-1.5 ${theme.surface} ${theme.hover}`}
                >
                  <div>
                    <div className={`mb-5 h-1.5 w-16 rounded-full ${theme.bar}`} />
                    <div className="flex items-start justify-between gap-4">
                      <div className={`rounded-xl border p-2.5 ${theme.icon}`}>
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-jade/50 bg-forest-deep/85 px-3 py-1 text-xs font-semibold text-icemint">
                        <Calendar className="h-3.5 w-3.5 text-seafoam" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-icemint">{item.degree}</h3>
                    <p className="mt-1 text-sm font-semibold text-seafoam">
                      {item.institution}
                    </p>

                    {item.score && (
                      <p className="mt-2 text-xs font-medium text-seafoam/90">
                        Status: <span className="font-semibold text-icemint">{item.score}</span>
                      </p>
                    )}
                  </div>

                  {item.highlights?.length > 0 && (
                    <div className="mt-5 border-t border-jade/40 pt-4">
                      <p className="mb-2.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-seafoam">
                        <BookOpen className="h-3.5 w-3.5 text-icemint" />
                        Key Focus Areas
                      </p>
                      <ul className="space-y-1.5 text-xs font-medium text-icemint">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-center gap-2">
                            <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
