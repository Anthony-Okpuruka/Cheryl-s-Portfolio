import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

const DARK_SECTIONS = new Set(['about', 'experience', 'certifications', 'contact']);

function LinkedInMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isOverDark = scrolled && DARK_SECTIONS.has(activeSection);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          !scrolled
            ? 'bg-transparent text-[#080808]'
            : isOverDark
              ? 'bg-[#080808]/95 text-[#F7F5F0] border-b border-[#FFFFFF]/12 backdrop-blur-md'
              : 'bg-[#F7F5F0]/95 text-[#080808] border-b border-[#080808]/10 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-8 px-6 sm:px-10 lg:px-14">
          {/* Left: Brand Lockup */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex flex-col leading-none whitespace-nowrap shrink-0 focus-visible:outline-current"
          >
            <span className="font-display text-base sm:text-lg tracking-[0.16em] font-medium uppercase">
              {PROFILE.displayName}
            </span>
            <span
              className={`mt-1 font-sans text-[9px] tracking-[0.3em] uppercase transition-colors ${
                isOverDark ? 'text-[#C7C7C7]' : 'text-[#666666]'
              }`}
            >
              {PROFILE.navSubtitle}
            </span>
          </a>

          {/* Center / Right Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const normalizedActive =
                activeSection === 'certifications' || activeSection === 'strengths'
                  ? 'education'
                  : activeSection;
              const isActive = normalizedActive === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  data-active={isActive}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`nav-link-underline font-sans text-[12px] tracking-[0.18em] uppercase whitespace-nowrap shrink-0 transition-opacity ${
                    isActive ? 'opacity-100 font-medium' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: LinkedIn + Mobile Trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cheryl Okpuruka on LinkedIn"
              className={`hidden sm:inline-flex h-10 w-10 items-center justify-center border transition-colors ${
                isOverDark
                  ? 'border-[#FFFFFF]/20 text-[#F7F5F0] hover:bg-[#F7F5F0] hover:text-[#080808]'
                  : 'border-[#080808]/20 text-[#080808] hover:bg-[#080808] hover:text-[#F7F5F0]'
              }`}
            >
              <LinkedInMark className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`inline-flex lg:hidden h-11 w-11 items-center justify-center border transition-colors cursor-pointer ${
                isOverDark
                  ? 'border-[#FFFFFF]/20 text-[#F7F5F0]'
                  : 'border-[#080808]/20 text-[#080808]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Monochromatic Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080808] text-[#F7F5F0] px-6 py-6 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-5">
              <div className="flex flex-col leading-none">
                <span className="font-display text-base tracking-[0.16em] uppercase">
                  {PROFILE.displayName}
                </span>
                <span className="mt-1 text-[9px] tracking-[0.3em] uppercase text-[#929292]">
                  {PROFILE.navSubtitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#FFFFFF]/20 text-[#F7F5F0] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-2 py-8">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.3 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`flex items-baseline justify-between border-b border-[#FFFFFF]/10 py-4 transition-colors ${
                      isActive ? 'text-[#FFFFFF]' : 'text-[#C7C7C7] hover:text-[#FFFFFF]'
                    }`}
                  >
                    <span className="font-display text-3xl tracking-tight">{link.label}</span>
                    <span className="font-sans text-xs tracking-[0.22em] text-[#929292] tabular-nums">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="flex flex-col gap-3 border-t border-[#FFFFFF]/15 pt-5 text-xs tracking-[0.16em] text-[#C7C7C7]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#FFFFFF] transition-colors"
              >
                {PROFILE.email}
              </a>
              <div className="flex items-center justify-between">
                <a href={PROFILE.phoneHref} className="hover:text-[#FFFFFF] transition-colors">
                  {PROFILE.phoneDisplay}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 uppercase hover:text-[#FFFFFF] transition-colors"
                >
                  <LinkedInMark className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
