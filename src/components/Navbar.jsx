import { useState } from 'react';
import { Github, Linkedin, Menu, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Internships', href: '#internships' },
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-moss/80 bg-cream/85 backdrop-blur-xl">
      {/* Palette accent hairline */}
      <div className="h-1 w-full bg-gradient-to-r from-sand via-moss to-sage" />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="group inline-flex items-center gap-1.5 text-lg font-bold tracking-tight text-ink transition hover:opacity-85"
        >
          <span>{PROFILE.name}</span>
          <span className="animate-gradient-text bg-gradient-to-r from-sage-deep via-sage to-moss bg-clip-text text-2xl leading-none text-transparent">
            .
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-5 text-sm font-medium text-ink-muted">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-1 transition hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-sage after:to-sage-deep after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 border-l border-moss pl-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="rounded-lg border border-moss bg-sand/70 p-2 text-ink-muted transition duration-300 hover:-translate-y-0.5 hover:border-sage hover:bg-moss/60 hover:text-ink"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="rounded-lg border border-moss bg-sand/70 p-2 text-ink-muted transition duration-300 hover:-translate-y-0.5 hover:border-sage hover:bg-moss/60 hover:text-ink"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-sage-deep/20 bg-gradient-to-r from-moss to-sage px-4 py-2 text-sm font-semibold text-ink shadow-sm transition duration-300 hover:-translate-y-0.5 hover:brightness-95"
            >
              <Sparkles className="h-3.5 w-3.5 text-sage-deep" />
              Hire Me
            </a>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-moss bg-sand/80 p-2 text-ink transition hover:border-sage md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-moss bg-cream/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <ul className="space-y-3 text-sm font-medium text-ink-muted">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 transition hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-3 border-t border-moss pt-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-moss bg-sand px-3 py-2 text-xs font-medium text-ink"
            >
              <Github className="h-4 w-4 text-sage-deep" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-moss bg-sand px-3 py-2 text-xs font-medium text-ink"
            >
              <Linkedin className="h-4 w-4 text-sage-deep" />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
