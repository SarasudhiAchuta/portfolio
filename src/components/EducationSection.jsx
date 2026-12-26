import { BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import Reveal from './Reveal';

const EDU_THEMES = [
  {
    surface: 'bg-teal/55 border-emerald/35',
    bar: 'bg-gradient-to-r from-mint via-emerald to-teal',
    icon: 'border-mint/40 bg-ocean-deep/75 text-mint',
    dot: 'bg-mint',
    hover: 'hover:border-mint/70 hover:shadow-lg hover:shadow-mint/10',
  },
  {
    surface: 'bg-ocean-deep/75 border-teal',
    bar: 'bg-gradient-to-r from-emerald via-mint to-emerald',
    icon: 'border-emerald/45 bg-teal/70 text-mint',
    dot: 'bg-emerald',
    hover: 'hover:border-emerald/80 hover:shadow-lg hover:shadow-emerald/15',
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-teal/80 bg-ocean py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mint">
              Academic Background
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-snow">
              Education
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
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
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal bg-ocean-deep/80 px-3 py-1 text-xs font-semibold text-mint">
                        <Calendar className="h-3.5 w-3.5 text-emerald" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-snow">{item.degree}</h3>
                    <p className="mt-1 text-sm font-semibold text-mint">
                      {item.institution}
                    </p>

                    {item.score && (
                      <p className="mt-2 text-xs font-medium text-mist">
                        Status: <span className="font-semibold text-snow">{item.score}</span>
                      </p>
                    )}
                  </div>

                  {item.highlights?.length > 0 && (
                    <div className="mt-5 border-t border-teal pt-4">
                      <p className="mb-2.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-mist">
                        <BookOpen className="h-3.5 w-3.5 text-emerald" />
                        Key Focus Areas
                      </p>
                      <ul className="space-y-1.5 text-xs font-medium text-snow">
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
