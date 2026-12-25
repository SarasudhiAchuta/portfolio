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
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/75 backdrop-blur-xl">
      {/* Subtle colorful top hairline */}
      <div className="h-0.5 w-full bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-amber-400" />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="group inline-flex items-center gap-1.5 text-lg font-bold tracking-tight text-white transition hover:opacity-95"
        >
          <span>{PROFILE.name}</span>
          <span className="animate-gradient-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-400 bg-clip-text text-2xl leading-none text-transparent">
            .
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-5 text-sm font-medium text-zinc-400">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-1 transition hover:text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:to-fuchsia-400 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 border-l border-zinc-800 pl-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-500/50 hover:text-fuchsia-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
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
          className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-300 transition hover:border-fuchsia-500/50 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-zinc-950/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <ul className="space-y-3 text-sm font-medium text-zinc-300">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 transition hover:text-cyan-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-3 border-t border-zinc-800 pt-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-medium text-cyan-300"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-medium text-fuchsia-300"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
