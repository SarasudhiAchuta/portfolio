import { BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import Reveal from './Reveal';

const EDU_THEMES = [
  {
    surface: 'bg-sand/85 border-moss',
    bar: 'bg-gradient-to-r from-sage-deep via-sage to-moss',
    icon: 'border-sage/60 bg-cream text-sage-deep',
    dot: 'bg-sage-deep',
    hover: 'hover:border-sage hover:shadow-lg hover:shadow-sage/20',
  },
  {
    surface: 'bg-moss/45 border-sage/70',
    bar: 'bg-gradient-to-r from-moss via-sage to-sage-deep',
    icon: 'border-sage/60 bg-cream text-sage-deep',
    dot: 'bg-sage-deep',
    hover: 'hover:border-sage-deep/50 hover:shadow-lg hover:shadow-sage/20',
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-moss/70 bg-cream py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-sage-deep">
              Academic Background
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
              Education
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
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
                  className={`flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 ${theme.surface} ${theme.hover}`}
                >
                  <div>
                    <div className={`mb-5 h-1.5 w-16 rounded-full ${theme.bar}`} />
                    <div className="flex items-start justify-between gap-4">
                      <div className={`rounded-xl border p-2.5 ${theme.icon}`}>
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-moss bg-cream/90 px-3 py-1 text-xs font-semibold text-ink">
                        <Calendar className="h-3.5 w-3.5 text-sage-deep" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-ink">{item.degree}</h3>
                    <p className="mt-1 text-sm font-semibold text-sage-deep">
                      {item.institution}
                    </p>

                    {item.score && (
                      <p className="mt-2 text-xs font-medium text-ink-muted">
                        Status: <span className="font-semibold text-ink">{item.score}</span>
                      </p>
                    )}
                  </div>

                  {item.highlights?.length > 0 && (
                    <div className="mt-5 border-t border-moss pt-4">
                      <p className="mb-2.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
                        <BookOpen className="h-3.5 w-3.5 text-sage-deep" />
                        Key Focus Areas
                      </p>
                      <ul className="space-y-1.5 text-xs font-medium text-ink">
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
