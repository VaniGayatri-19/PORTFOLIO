import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { SkillsGrid } from './components/SkillsGrid';
import { ExperienceSpotlight } from './components/ExperienceSpotlight';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ContactFooter } from './components/ContactFooter';
import { CertificationsModal } from './components/CertificationsModal';
import { InteractiveResumeModal } from './components/InteractiveResumeModal';
import { ScheduleModal } from './components/ScheduleModal';
import { ValenceMatrixModal } from './components/ValenceMatrixModal';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [certificationsModalOpen, setCertificationsModalOpen] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [valenceMatrixOpen, setValenceMatrixOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050811]/90 text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans">
      
      {/* Spline 3D Aura Background Animation */}
      <div className="spline-container fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-80">
        <iframe
          src="https://my.spline.design/bganimation-xIKR0ZTWWoifZLAKROH7y9YL"
          frameBorder="0"
          width="100%"
          height="100%"
          id="aura-spline"
          title="Spline Background Animation"
          className="w-full h-full border-0 pointer-events-none"
        ></iframe>
      </div>

      {/* Navigation Header */}
      <Header
        onOpenResume={() => setResumeModalOpen(true)}
        onOpenContact={() => setScheduleModalOpen(true)}
      />

      {/* Hero Banner Section */}
      <HeroSection
        onOpenSchedule={() => setScheduleModalOpen(true)}
        onOpenValenceMatrix={() => setValenceMatrixOpen(true)}
      />

      {/* Main Interactive Analytics & Skill Metrics Dashboard */}
      <AnalyticsDashboard
        onOpenCertificates={() => setCertificationsModalOpen(true)}
      />

      {/* Experience & Practical Spotlight (Live Console Simulator) */}
      <ExperienceSpotlight
        onOpenCertificates={() => setCertificationsModalOpen(true)}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Detailed Technical Skills Grid */}
      <SkillsGrid />

      {/* Projects Showcase */}
      <ProjectsShowcase />

      {/* Call To Action & Footer */}
      <ContactFooter
        onOpenSchedule={() => setScheduleModalOpen(true)}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Popups & Modals */}
      <CertificationsModal
        isOpen={certificationsModalOpen}
        onClose={() => setCertificationsModalOpen(false)}
      />

      <InteractiveResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      <ScheduleModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
      />

      <ValenceMatrixModal
        isOpen={valenceMatrixOpen}
        onClose={() => setValenceMatrixOpen(false)}
      />

    </div>
  );
}
