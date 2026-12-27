'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/apiClient';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import ExperienceSection from './ExperienceSection';
import CertificationsSection from './CertificationsSection';
import ContactSection from './ContactSection';

export default function PortfolioClient() {
  const [data, setData] = useState({
    profile: null,
    projects: [],
    skills: [],
    experiences: [],
    certifications: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    apiClient
      .get('/portfolio')
      .then((res) => {
        if (mounted) {
          setData(res.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(
            err.response?.data?.error ||
              'Could not load portfolio data. Ensure MongoDB is running.'
          );
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="space-y-3 text-center">
          <div className="w-10 h-10 mx-auto rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
          <p className="font-mono text-xs text-slate-500">Loading analytics portfolio...</p>
        </div>
      </div>
    );
  }

  const hasSkills = data.skills?.length > 0;
  const hasProjects = data.projects?.length > 0;
  const hasExperience = data.experiences?.length > 0;
  const hasCertifications = data.certifications?.length > 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        brandName={data.profile?.name || 'Jenny'}
        profileImage={data.profile?.profileImage}
        visibleSections={{
          skills: hasSkills,
          projects: hasProjects,
          experience: hasExperience,
          certifications: hasCertifications,
          contact: true,
        }}
      />
      {error && (
        <div className="bg-amber-500/10 border-b border-amber-500/30 text-amber-600 dark:text-amber-300 text-xs text-center py-2 px-4">
          {error}
        </div>
      )}
      <main className="flex-1">
        <HeroSection profile={data.profile} />
        {hasSkills && (
          <SkillsSection
            skills={data.skills}
            aboutExtended={data.profile?.aboutExtended}
          />
        )}
        {hasProjects && <ProjectsSection projects={data.projects} />}
        {hasExperience && <ExperienceSection experiences={data.experiences} />}
        {hasCertifications && (
          <CertificationsSection certifications={data.certifications} />
        )}
        <ContactSection email={data.profile?.email} />
      </main>
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} {data.profile?.name || 'Jenny'} — Agentic AI Engineer &amp; Data Analyst. Built with Next.js &amp; MongoDB.
      </footer>
    </div>
  );
}

