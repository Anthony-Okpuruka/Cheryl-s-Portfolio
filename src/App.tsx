import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SuitRevealLoader } from './components/SuitRevealLoader';
import { EditorialCursor } from './components/EditorialCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { StrengthsSection } from './components/StrengthsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const SESSION_KEY = 'cheryl_okpuruka_suit_intro_seen';
const OBSERVED_SECTIONS = [
  'home',
  'about',
  'expertise',
  'experience',
  'education',
  'certifications',
  'strengths',
  'contact',
];

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [quickMode, setQuickMode] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [introKey, setIntroKey] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  const handleIntroComplete = useCallback(() => {
    setIntroVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions in private browsing
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setQuickMode(false);
    setIntroKey((k) => k + 1);
    setIntroVisible(true);
  }, []);

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const sectionId = visible[0].target.id;
          // Map sub-sections cleanly to primary nav highlights while keeping dark/light detection exact
          setActiveSection(sectionId);
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#080808]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[#080808] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-[#F7F5F0]"
        >
          Skip to main content
        </a>

        <SuitRevealLoader
          key={introKey}
          isVisible={introVisible}
          isQuickMode={quickMode}
          onComplete={handleIntroComplete}
        />

        <EditorialCursor />

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <HeroSection ready={!introVisible} />
          <AboutSection />
          <CapabilitiesSection />
          <ExperienceSection />
          <EducationSection />
          <CertificationsSection />
          <StrengthsSection />
          <ContactSection />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
      </div>
    </MotionConfig>
  );
}
