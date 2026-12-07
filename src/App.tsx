import { useState } from 'react';
import { AboutExpertiseSection } from './components/AboutExpertiseSection';
import { ContactSection } from './components/ContactSection';
import { CvExperienceSection } from './components/CvExperienceSection';
import { CvModal } from './components/CvModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { WritingSection } from './components/WritingSection';
import {
  DEFAULT_ARTICLES,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  GITHUB_PROFILE_URL,
  LINKEDIN_PROFILE_URL,
  MEDIUM_PROFILE_URL,
} from './data/defaultPortfolio';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar
          fullName={DEFAULT_PROFILE.fullName}
          onOpenCv={() => setCvModalOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            profile={DEFAULT_PROFILE}
            onOpenCv={() => setCvModalOpen(true)}
          />

          <AboutExpertiseSection profile={DEFAULT_PROFILE} />

          <CvExperienceSection
            experiences={DEFAULT_EXPERIENCES}
            onOpenCv={() => setCvModalOpen(true)}
          />

          <ProjectsSection projects={DEFAULT_PROJECTS} />

          <WritingSection articles={DEFAULT_ARTICLES} />

          <ContactSection profile={DEFAULT_PROFILE} />
        </main>

        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
          <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>
              © {new Date().getFullYear()} {DEFAULT_PROFILE.fullName}. {DEFAULT_PROFILE.location}.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={MEDIUM_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Medium
              </a>
            </div>
          </div>
        </footer>

        <CvModal
          open={cvModalOpen}
          cvUrl={DEFAULT_PROFILE.cvUrl}
          fullName={DEFAULT_PROFILE.fullName}
          onClose={() => setCvModalOpen(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
