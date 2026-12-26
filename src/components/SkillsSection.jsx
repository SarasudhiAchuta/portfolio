import { SKILL_CATEGORIES } from '../data/portfolioData';
import Reveal from './Reveal';

const CARD_THEMES = [
  {
    surface: 'bg-forest-deep/75 border-jade/45',
    bar: 'from-icemint via-seafoam to-jade',
    border: 'hover:border-seafoam/70 hover:shadow-jade/20',
    pill: 'border-jade/50 bg-forest/90 text-icemint hover:bg-jade/30',
  },
  {
    surface: 'bg-jade/15 border-jade/55',
    bar: 'from-seafoam via-jade to-seafoam',
    border: 'hover:border-icemint/60 hover:shadow-jade/20',
    pill: 'border-seafoam/40 bg-forest-deep/85 text-icemint hover:border-icemint/60',
  },
  {
    surface: 'bg-forest-deep/75 border-jade/45',
    bar: 'from-jade via-seafoam to-icemint',
    border: 'hover:border-seafoam/70 hover:shadow-jade/20',
    pill: 'border-jade/50 bg-forest/90 text-icemint hover:bg-jade/30',
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-jade/40 bg-forest-deep/45 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-seafoam">
              Technical Stack
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-icemint">
              Skills structured from UI to cloud backend
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-seafoam sm:text-base">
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
                  <h3 className="text-lg font-bold text-icemint">{group.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-seafoam">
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
