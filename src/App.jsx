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
    <div className="min-h-screen bg-ocean text-snow">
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

      <footer className="border-t border-teal bg-ocean-deep/70 py-8 text-center text-xs text-mist">
        <div className="mx-auto mb-4 h-px max-w-xs bg-gradient-to-r from-transparent via-emerald to-transparent" />
        &copy; {new Date().getFullYear()} {PROFILE.name} &bull;{' '}
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-mint transition hover:text-emerald hover:underline"
        >
          GitHub
        </a>{' '}
        &bull;{' '}
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-emerald transition hover:text-mint hover:underline"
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
