import { BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import Reveal from './Reveal';

const EDU_THEMES = [
  {
    bar: 'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500',
    icon: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    inst: 'text-fuchsia-300',
    dot: 'bg-fuchsia-400',
    hover: 'hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10',
  },
  {
    bar: 'bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400',
    icon: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    inst: 'text-cyan-300',
    dot: 'bg-cyan-400',
    hover: 'hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10',
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-zinc-900 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-xs font-semibold uppercase tracking-widest text-transparent">
              Academic Background
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Education
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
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
                  className={`flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 transition duration-300 hover:-translate-y-1.5 ${theme.hover}`}
                >
                  <div>
                    <div className={`mb-5 h-1.5 w-16 rounded-full ${theme.bar}`} />
                    <div className="flex items-start justify-between gap-4">
                      <div className={`rounded-xl border p-2.5 ${theme.icon}`}>
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-300">
                        <Calendar className="h-3.5 w-3.5 text-fuchsia-400" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-white">{item.degree}</h3>
                    <p className={`mt-1 text-sm font-medium ${theme.inst}`}>
                      {item.institution}
                    </p>

                    {item.score && (
                      <p className="mt-2 text-xs font-medium text-zinc-400">
                        Grade / Score: <span className="text-zinc-200">{item.score}</span>
                      </p>
                    )}
                  </div>

                  {item.highlights?.length > 0 && (
                    <div className="mt-5 border-t border-zinc-800/80 pt-4">
                      <p className="mb-2.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        <BookOpen className="h-3.5 w-3.5 text-violet-400" />
                        Key Focus Areas
                      </p>
                      <ul className="space-y-1.5 text-xs text-zinc-300">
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
