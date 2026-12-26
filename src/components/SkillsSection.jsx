import { SKILL_CATEGORIES } from '../data/portfolioData';
import Reveal from './Reveal';

const CARD_THEMES = [
  {
    surface: 'bg-teal/55 border-emerald/35',
    bar: 'from-mint via-emerald to-teal',
    border: 'hover:border-mint/70 hover:shadow-mint/10',
    pill: 'border-emerald/40 bg-ocean-deep/75 text-mint hover:bg-ocean',
  },
  {
    surface: 'bg-ocean-deep/70 border-teal',
    bar: 'from-emerald via-mint to-emerald',
    border: 'hover:border-emerald/80 hover:shadow-emerald/15',
    pill: 'border-teal bg-teal/65 text-snow hover:border-mint/50',
  },
  {
    surface: 'bg-teal/55 border-emerald/35',
    bar: 'from-teal via-emerald to-mint',
    border: 'hover:border-mint/70 hover:shadow-mint/10',
    pill: 'border-emerald/40 bg-ocean-deep/75 text-mint hover:bg-ocean',
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-teal/80 bg-teal/25 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mint">
              Technical Stack
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-snow">
              Skills structured from UI to cloud backend
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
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
                  className={`h-full rounded-2xl border p-6 shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${theme.surface} ${theme.border}`}
                >
                  <div className={`mb-4 h-1.5 w-14 rounded-full bg-gradient-to-r ${theme.bar}`} />
                  <h3 className="text-lg font-bold text-snow">{group.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {group.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition duration-200 hover:-translate-y-0.5 ${theme.pill}`}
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
