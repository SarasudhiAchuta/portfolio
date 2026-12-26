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
    <header className="sticky top-0 z-40 border-b border-jade/45 bg-forest/85 backdrop-blur-xl">
      {/* Top Color Hunt Accent Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-forest via-jade to-seafoam" />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="group inline-flex items-center gap-1.5 text-lg font-bold tracking-tight text-icemint transition hover:opacity-90"
        >
          <span>{PROFILE.name}</span>
          <span className="animate-gradient-text bg-gradient-to-r from-seafoam via-icemint to-jade bg-clip-text text-2xl leading-none text-transparent">
            .
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-5 text-sm font-medium text-seafoam">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-1 transition hover:text-icemint after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-jade after:to-seafoam after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 border-l border-jade/45 pl-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="rounded-lg border border-jade/50 bg-forest-deep/75 p-2 text-seafoam transition duration-300 hover:-translate-y-0.5 hover:border-seafoam hover:text-icemint"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="rounded-lg border border-jade/50 bg-forest-deep/75 p-2 text-seafoam transition duration-300 hover:-translate-y-0.5 hover:border-seafoam hover:text-icemint"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-seafoam to-icemint px-4 py-2 text-sm font-bold text-forest shadow-md shadow-forest-deep/30 transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Hire Me
            </a>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-jade/50 bg-forest-deep/80 p-2 text-icemint transition hover:border-seafoam md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-jade/45 bg-forest-deep/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <ul className="space-y-3 text-sm font-medium text-seafoam">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 transition hover:text-icemint"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-3 border-t border-jade/45 pt-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-jade/50 bg-forest px-3 py-2 text-xs font-semibold text-icemint"
            >
              <Github className="h-4 w-4 text-seafoam" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-jade/50 bg-forest px-3 py-2 text-xs font-semibold text-icemint"
            >
              <Linkedin className="h-4 w-4 text-seafoam" />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
