import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.classList.add('overflow-hidden');
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('overflow-hidden');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="animate-modal-pop relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-gradient-to-br from-cyan-500/30 via-fuchsia-500/30 to-amber-400/30 p-[1px] shadow-2xl">
        <div className="relative rounded-2xl bg-zinc-900 p-7 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-5 top-5 rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-xs font-semibold uppercase tracking-widest text-transparent">
            {project.number} / {project.category}
          </span>
          <h3 id="modal-project-title" className="mt-2 text-2xl font-bold text-white">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed">
            <div className="rounded-xl border border-rose-500/20 bg-zinc-950/80 p-4">
              <h4 className="font-semibold text-rose-300">Problem</h4>
              <p className="mt-1 text-zinc-300">{project.problem}</p>
            </div>
            <div className="rounded-xl border border-cyan-500/20 bg-zinc-950/80 p-4">
              <h4 className="font-semibold text-cyan-300">Solution</h4>
              <p className="mt-1 text-zinc-300">{project.solution}</p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-zinc-950/80 p-4">
              <h4 className="font-semibold text-emerald-300">Outcome</h4>
              <p className="mt-1 text-zinc-300">{project.outcome}</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:text-white"
            >
              Close
            </button>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              <Github className="h-4 w-4" />
              View Repository
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
