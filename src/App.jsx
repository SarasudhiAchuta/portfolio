import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />

      <main>
        <Hero />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-500">
        <div className="mx-auto mb-4 h-px max-w-xs bg-gradient-to-r from-transparent via-fuchsia-500/50 to-transparent" />
        &copy; {new Date().getFullYear()} {PROFILE.name} &bull;{' '}
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 transition hover:text-cyan-300 hover:underline"
        >
          GitHub
        </a>{' '}
        &bull;{' '}
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-fuchsia-400 transition hover:text-fuchsia-300 hover:underline"
        >
          LinkedIn
        </a>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
