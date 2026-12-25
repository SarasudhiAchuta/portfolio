import { SKILL_CATEGORIES } from '../data/portfolioData';
import Reveal from './Reveal';

const CARD_THEMES = [
  {
    bar: 'from-violet-500 via-fuchsia-500 to-pink-500',
    border: 'hover:border-fuchsia-500/50 hover:shadow-fuchsia-500/10',
    pill: 'border-fuchsia-500/25 bg-fuchsia-500/10 text-fuchsia-200 hover:bg-fuchsia-500/20',
  },
  {
    bar: 'from-emerald-400 via-teal-400 to-cyan-400',
    border: 'hover:border-emerald-500/50 hover:shadow-emerald-500/10',
    pill: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20',
  },
  {
    bar: 'from-sky-400 via-indigo-500 to-purple-500',
    border: 'hover:border-sky-500/50 hover:shadow-sky-500/10',
    pill: 'border-sky-500/25 bg-sky-500/10 text-sky-200 hover:bg-sky-500/20',
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-zinc-900 bg-zinc-900/25 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Technical Stack
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Skills structured from UI to cloud backend
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Every skill listed below is actively demonstrated across public repositories—combining
              interactive React interfaces, structured APIs, and AWS serverless deployment.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SKILL_CATEGORIES.map((group, index) => {
            const theme = CARD_THEMES[index % CARD_THEMES.length];
            return (
              <Reveal key={group.title} delay={index * 110}>
                <div
                  className={`h-full rounded-2xl border border-zinc-800 bg-zinc-900/75 p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${theme.border}`}
                >
                  <div className={`mb-4 h-1.5 w-14 rounded-full bg-gradient-to-r ${theme.bar}`} />
                  <h3 className="text-lg font-bold text-white">{group.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {group.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition duration-200 hover:-translate-y-0.5 ${theme.pill}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
