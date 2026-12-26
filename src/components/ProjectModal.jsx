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
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="animate-modal-pop relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-gradient-to-br from-seafoam/55 via-jade/60 to-forest p-[1.5px] shadow-2xl">
        <div className="relative rounded-2xl bg-forest-deep p-7 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-5 top-5 rounded-lg border border-jade/50 bg-forest p-1.5 text-seafoam transition hover:border-icemint hover:text-icemint"
          >
            <X className="h-4 w-4" />
          </button>

          <span className="text-xs font-bold uppercase tracking-widest text-seafoam">
            {project.number} / {project.category}
          </span>
          <h3 id="modal-project-title" className="mt-2 text-2xl font-bold text-icemint">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-seafoam">{project.subtitle}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-jade/50 bg-jade/20 px-3 py-1 text-xs font-semibold text-icemint"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed">
            <div className="rounded-xl border border-jade/45 bg-forest/75 p-4">
              <h4 className="font-bold text-icemint">Problem</h4>
              <p className="mt-1 text-seafoam">{project.problem}</p>
            </div>
            <div className="rounded-xl border border-jade/60 bg-jade/20 p-4">
              <h4 className="font-bold text-icemint">Solution</h4>
              <p className="mt-1 text-icemint/90">{project.solution}</p>
            </div>
            <div className="rounded-xl border border-seafoam/45 bg-seafoam/15 p-4">
              <h4 className="font-bold text-icemint">Outcome</h4>
              <p className="mt-1 text-icemint/90">{project.outcome}</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-jade/50 bg-forest px-4 py-2.5 text-sm font-semibold text-seafoam transition hover:text-icemint"
            >
              Close
            </button>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-seafoam to-icemint px-5 py-2.5 text-sm font-bold text-forest transition hover:brightness-105"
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
