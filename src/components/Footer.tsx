import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#080808] text-[#F7F5F0] border-t border-[#FFFFFF]/12">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Identity & Editorial Motto */}
          <div className="lg:col-span-5">
            <p className="font-display text-2xl sm:text-3xl tracking-[0.14em] uppercase text-[#FFFFFF]">
              {PROFILE.displayName}
            </p>
            <p className="mt-3 font-editorial italic text-xl text-[#C7C7C7]">
              &ldquo;{PROFILE.footerTagline}&rdquo;
            </p>
            <p className="mt-4 font-sans text-[11px] tracking-[0.2em] uppercase text-[#888888]">
              {PROFILE.designation}
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="lg:col-span-4 grid grid-cols-2 gap-x-8 gap-y-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="font-sans text-xs tracking-[0.2em] uppercase text-[#C7C7C7] transition-colors hover:text-[#FFFFFF] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Direct Channels & Utilities */}
          <div className="lg:col-span-3 flex flex-col lg:items-end gap-3 text-xs tracking-[0.16em]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[#C7C7C7] transition-colors hover:text-[#FFFFFF]"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uppercase text-[#C7C7C7] transition-colors hover:text-[#FFFFFF]"
            >
              LinkedIn Profile
            </a>
            <div className="mt-3 flex items-center gap-4">
              <button
                type="button"
                onClick={onReplayIntro}
                className="border border-[#FFFFFF]/18 px-3.5 py-2 text-[10px] tracking-[0.22em] uppercase text-[#C7C7C7] transition-colors hover:border-[#FFFFFF]/45 hover:text-[#FFFFFF] cursor-pointer whitespace-nowrap"
              >
                Replay Opening
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                aria-label="Back to top"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#FFFFFF]/18 text-[#C7C7C7] transition-colors hover:border-[#FFFFFF]/45 hover:text-[#FFFFFF] cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#FFFFFF]/10 pt-8 font-sans text-[11px] tracking-[0.14em] text-[#888888]">
          <p className="tabular-nums">
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
