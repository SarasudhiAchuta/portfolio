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
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="animate-modal-pop relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-gradient-to-br from-moss via-sage to-sand p-[1.5px] shadow-2xl">
        <div className="relative rounded-2xl bg-cream p-7 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-5 top-5 rounded-lg border border-moss bg-sand p-1.5 text-ink-muted transition hover:border-sage hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>

          <span className="text-xs font-bold uppercase tracking-widest text-sage-deep">
            {project.number} / {project.category}
          </span>
          <h3 id="modal-project-title" className="mt-2 text-2xl font-bold text-ink">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-ink-muted">{project.subtitle}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-moss bg-sand/85 px-3 py-1 text-xs font-semibold text-ink"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed">
            <div className="rounded-xl border border-moss bg-sand/65 p-4">
              <h4 className="font-bold text-ink">Problem</h4>
              <p className="mt-1 text-ink-muted">{project.problem}</p>
            </div>
            <div className="rounded-xl border border-sage/60 bg-moss/45 p-4">
              <h4 className="font-bold text-ink">Solution</h4>
              <p className="mt-1 text-ink-muted">{project.solution}</p>
            </div>
            <div className="rounded-xl border border-sage bg-sage/30 p-4">
              <h4 className="font-bold text-ink">Outcome</h4>
              <p className="mt-1 text-ink-muted">{project.outcome}</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-moss bg-sand px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-moss/60"
            >
              Close
            </button>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-sage-deep/20 bg-gradient-to-r from-moss to-sage px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-95"
            >
              <Github className="h-4 w-4 text-sage-deep" />
              View Repository
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
