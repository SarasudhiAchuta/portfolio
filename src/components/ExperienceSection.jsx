import { useState } from 'react';
import { Briefcase, Calendar, ExternalLink, Plus, Trash2, X } from 'lucide-react';
import { INTERNSHIPS, PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

const INTERNSHIPS_STORAGE_KEY = 'portfolio_custom_internships';

const INTERNSHIP_THEMES = [
  {
    surface: 'bg-forest-deep/75 border-jade/45',
    badge: 'border-seafoam/40 bg-forest/90 text-icemint',
    hover: 'hover:border-seafoam/70 hover:shadow-jade/20',
  },
  {
    surface: 'bg-jade/15 border-jade/55',
    badge: 'border-jade/60 bg-forest-deep/85 text-seafoam',
    hover: 'hover:border-icemint/60 hover:shadow-jade/20',
  },
  {
    surface: 'bg-forest-deep/75 border-jade/45',
    badge: 'border-seafoam/40 bg-forest/90 text-icemint',
    hover: 'hover:border-seafoam/70 hover:shadow-jade/20',
  },
];

export default function ExperienceSection() {
  const [customInternships, setCustomInternships] = useState(() => {
    try {
      const saved = localStorage.getItem(INTERNSHIPS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({
    role: '',
    organization: '',
    duration: '',
    description: '',
    skills: '',
    link: PROFILE.githubUrl,
  });

  const allInternships = [...customInternships, ...INTERNSHIPS];

  const handleAddInternship = (event) => {
    event.preventDefault();
    const newItem = {
      id: `custom-intern-${Date.now()}`,
      role: form.role.trim(),
      organization: form.organization.trim(),
      duration: form.duration.trim() || 'Completed',
      description: form.description.trim(),
      skills: form.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      link: form.link.trim() || PROFILE.githubUrl,
      isCustom: true,
    };

    const updated = [newItem, ...customInternships];
    setCustomInternships(updated);
    try {
      localStorage.setItem(INTERNSHIPS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }

    setForm({
      role: '',
      organization: '',
      duration: '',
      description: '',
      skills: '',
      link: PROFILE.githubUrl,
    });
    setShowAddForm(false);
  };

  const handleRemoveCustom = (id) => {
    const updated = customInternships.filter((item) => item.id !== id);
    setCustomInternships(updated);
    try {
      localStorage.setItem(INTERNSHIPS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section id="internships" className="border-b border-jade/40 bg-forest-deep/45 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-seafoam">
                Practical Experience
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-icemint">
                Internships
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-seafoam sm:text-base">
                Verified internship repositories and hands-on technical training programs.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-jade/65 bg-jade/25 px-4 py-2.5 text-xs font-semibold text-icemint transition hover:border-seafoam hover:bg-jade/40"
            >
              {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4 text-seafoam" />}
              {showAddForm ? 'Cancel' : 'Add Internship'}
            </button>
          </div>
        </Reveal>

        {/* Interactive Add Internship Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddInternship}
            className="animate-modal-pop mt-8 rounded-2xl border border-jade/60 bg-forest-deep/90 p-6 shadow-xl"
          >
            <h3 className="text-sm font-bold text-icemint">Add an Internship</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Role (e.g. Cloud Engineering Intern)"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="rounded-xl border border-jade/50 bg-forest px-3.5 py-2.5 text-xs text-icemint placeholder-seafoam/60 focus:border-seafoam focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Organization (e.g. AWS / AICTE)"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                className="rounded-xl border border-jade/50 bg-forest px-3.5 py-2.5 text-xs text-icemint placeholder-seafoam/60 focus:border-seafoam focus:outline-none"
              />
              <input
                type="text"
                placeholder="Duration (e.g. May 2025 – Jul 2025)"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="rounded-xl border border-jade/50 bg-forest px-3.5 py-2.5 text-xs text-icemint placeholder-seafoam/60 focus:border-seafoam focus:outline-none"
              />
              <input
                type="text"
                placeholder="Skills (comma-separated, e.g. AWS, React)"
                value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                className="rounded-xl border border-jade/50 bg-forest px-3.5 py-2.5 text-xs text-icemint placeholder-seafoam/60 focus:border-seafoam focus:outline-none"
              />
              <input
                type="url"
                placeholder="Repository or proof URL (optional)"
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
                className="rounded-xl border border-jade/50 bg-forest px-3.5 py-2.5 text-xs text-icemint placeholder-seafoam/60 focus:border-seafoam focus:outline-none sm:col-span-2"
              />
            </div>
            <textarea
              rows={2}
              required
              placeholder="Brief summary of responsibilities and outcomes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-4 w-full rounded-xl border border-jade/50 bg-forest px-3.5 py-2.5 text-xs text-icemint placeholder-seafoam/60 focus:border-seafoam focus:outline-none"
            />
            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-seafoam to-icemint px-5 py-2 text-xs font-bold text-forest transition hover:brightness-105"
              >
                Save Internship
              </button>
            </div>
          </form>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {allInternships.map((item, index) => {
            const theme = INTERNSHIP_THEMES[index % INTERNSHIP_THEMES.length];
            return (
              <Reveal key={item.id} delay={index * 110}>
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border p-6 shadow-lg transition duration-300 hover:-translate-y-1.5 ${theme.surface} ${theme.hover}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className={`rounded-xl border p-2.5 ${theme.badge}`}>
                        <Briefcase className="h-4 w-4" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-jade/50 bg-forest-deep/85 px-2.5 py-1 text-[11px] font-semibold text-icemint">
                          <Calendar className="h-3 w-3 text-seafoam" />
                          {item.duration}
                        </span>
                        {item.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustom(item.id)}
                            aria-label="Remove added internship"
                            className="rounded-lg border border-jade/45 bg-forest-deep p-1.5 text-seafoam transition hover:text-icemint"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-seafoam">
                      {item.organization}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-icemint">{item.role}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-seafoam">
                      {item.description}
                    </p>

                    {item.skills?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-jade/45 bg-forest-deep/80 px-2.5 py-1 text-[11px] font-semibold text-icemint"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 border-t border-jade/40 pt-4 text-xs font-bold text-icemint transition hover:text-seafoam"
                  >
                    View repository
                    <ExternalLink className="h-3.5 w-3.5 text-seafoam" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
