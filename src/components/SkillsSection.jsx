import { SKILL_CATEGORIES } from '../data/portfolioData';
import Reveal from './Reveal';

const CARD_THEMES = [
  {
    surface: 'bg-sand/85 border-moss',
    bar: 'from-sage-deep via-sage to-moss',
    border: 'hover:border-sage hover:shadow-sage/20',
    pill: 'border-moss bg-cream/90 text-ink hover:bg-moss/70',
  },
  {
    surface: 'bg-moss/45 border-sage/70',
    bar: 'from-moss via-sage to-sage-deep',
    border: 'hover:border-sage-deep/50 hover:shadow-sage/20',
    pill: 'border-sage/50 bg-cream/90 text-ink hover:bg-sand',
  },
  {
    surface: 'bg-sand/85 border-moss',
    bar: 'from-sage via-moss to-cream',
    border: 'hover:border-sage hover:shadow-sage/20',
    pill: 'border-moss bg-cream/90 text-ink hover:bg-sage/45',
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-moss/70 bg-sand/35 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-sage-deep">
              Technical Stack
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
              Skills structured from UI to cloud backend
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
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
                  className={`h-full rounded-2xl border p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${theme.surface} ${theme.border}`}
                >
                  <div className={`mb-4 h-1.5 w-14 rounded-full bg-gradient-to-r ${theme.bar}`} />
                  <h3 className="text-lg font-bold text-ink">{group.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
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
