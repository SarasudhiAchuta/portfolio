import { useState } from 'react';
import { Briefcase, Calendar, ExternalLink, Plus, Trash2, X } from 'lucide-react';
import { INTERNSHIPS, PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

const INTERNSHIPS_STORAGE_KEY = 'portfolio_custom_internships';

const INTERNSHIP_THEMES = [
  {
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    org: 'text-emerald-400',
    hover: 'hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10',
  },
  {
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    org: 'text-amber-400',
    hover: 'hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10',
  },
  {
    badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    org: 'text-cyan-400',
    hover: 'hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10',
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
    <section id="internships" className="border-b border-zinc-900 bg-zinc-900/25 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-xs font-semibold uppercase tracking-widest text-transparent">
                Practical Experience
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Internships
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Verified internship repositories and hands-on technical training programs.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:border-emerald-400/60 hover:bg-emerald-500/20"
            >
              {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4 text-emerald-400" />}
              {showAddForm ? 'Cancel' : 'Add Internship'}
            </button>
          </div>
        </Reveal>

        {/* Interactive Add Internship Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddInternship}
            className="animate-modal-pop mt-8 rounded-2xl border border-emerald-500/30 bg-zinc-900/80 p-6"
          >
            <h3 className="text-sm font-bold text-white">Add an Internship</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Role (e.g. Cloud Engineering Intern)"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Organization (e.g. AWS / AICTE)"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Duration (e.g. May 2025 – Jul 2025)"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Skills (comma-separated, e.g. AWS, React)"
                value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="url"
                placeholder="Repository or proof URL (optional)"
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none sm:col-span-2"
              />
            </div>
            <textarea
              rows={2}
              required
              placeholder="Brief summary of responsibilities and outcomes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-4 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
            />
            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2 text-xs font-semibold text-white transition hover:brightness-110"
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
                  className={`flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/75 p-6 transition duration-300 hover:-translate-y-1.5 ${theme.hover}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className={`rounded-xl border p-2.5 ${theme.badge}`}>
                        <Briefcase className="h-4 w-4" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                          <Calendar className="h-3 w-3 text-cyan-400" />
                          {item.duration}
                        </span>
                        {item.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustom(item.id)}
                            aria-label="Remove added internship"
                            className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 transition hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className={`mt-4 text-xs font-semibold uppercase tracking-wider ${theme.org}`}>
                      {item.organization}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">{item.role}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>

                    {item.skills?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-zinc-200"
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
                    className={`mt-5 inline-flex items-center gap-1.5 border-t border-zinc-800/80 pt-4 text-xs font-semibold transition hover:brightness-125 ${theme.org}`}
                  >
                    View repository
                    <ExternalLink className="h-3.5 w-3.5" />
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
