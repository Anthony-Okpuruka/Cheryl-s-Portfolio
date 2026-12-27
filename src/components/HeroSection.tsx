import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between bg-[#F7F5F0] text-[#080808] pt-28 pb-12 sm:pt-32 lg:pt-36 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-[1440px] flex-1 px-6 sm:px-10 lg:px-14 flex items-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-10 xl:gap-14">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4">
            <div>
              {/* Kicker */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-[11px] sm:text-xs tracking-[0.26em] text-[#5C5C5C] uppercase"
              >
                {PROFILE.heroKicker}
              </motion.p>

              {/* Oversized Display Name */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 sm:mt-8 font-display text-[clamp(3.35rem,7vw,6.75rem)] leading-[0.94] tracking-[-0.02em] text-[#080808] font-medium"
              >
                <span className="block">{PROFILE.firstName}</span>
                <span className="block italic font-normal">{PROFILE.lastName}.</span>
              </motion.h1>

              {/* Exact Professional Designation */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.7, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 border-y border-[#080808]/15 py-3.5"
              >
                <p className="font-sans text-[11px] sm:text-xs tracking-[0.22em] text-[#151515] font-medium uppercase">
                  {PROFILE.designation}
                </p>
              </motion.div>

              {/* Supporting Introduction */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.75, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 max-w-xl font-editorial text-xl sm:text-2xl leading-[1.55] text-[#222222]"
              >
                {PROFILE.heroIntro}
              </motion.p>

              {/* Primary & Secondary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.75, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
              >
                <MagneticButton
                  onClick={() => scrollToSection('about')}
                  className="group inline-flex min-h-[48px] items-center gap-3 bg-[#080808] px-7 py-3.5 font-sans text-xs tracking-[0.2em] uppercase text-[#F7F5F0] transition-colors duration-200 hover:bg-[#1F1F1F] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore My Profile</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollToSection('contact')}
                  className="group inline-flex min-h-[48px] items-center gap-3 border border-[#080808] bg-transparent px-7 py-3.5 font-sans text-xs tracking-[0.2em] uppercase text-[#080808] transition-colors duration-200 hover:bg-[#080808] hover:text-[#F7F5F0] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Get in Touch</span>
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </MagneticButton>
              </motion.div>
            </div>

            {/* Bottom Quiet Institutional Anchor */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.56 }}
              className="mt-12 lg:mt-16 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] tracking-[0.18em] text-[#666666] uppercase"
            >
              <span>Godfrey Okoye University, Enugu</span>
              <span aria-hidden="true">·</span>
              <span>LL.B. (2021 – 2026)</span>
              <span aria-hidden="true">·</span>
              <span>ACArb (NICArb)</span>
            </motion.div>
          </div>

          {/* Right Editorial Portrait Column */}
          <div className="lg:col-span-5 flex items-stretch gap-4 sm:gap-5">
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(8% 0% 0% 0%)' }}
              animate={
                ready
                  ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                  : { opacity: 0, clipPath: 'inset(8% 0% 0% 0%)' }
              }
              transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex-1 overflow-hidden border border-[#080808]/15 bg-[#151515] aspect-[4/5] lg:aspect-auto lg:min-h-[580px]"
            >
              {!imgError ? (
                <motion.img
                  src={PROFILE.portraitPath}
                  alt="Portrait of Cheryl Ifunanya Okpuruka in formal black tailored attire standing before a neoclassical courthouse"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => setImgError(true)}
                  style={prefersReducedMotion ? undefined : { y: portraitY }}
                  className="h-[108%] w-full object-cover object-top grayscale contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#151515] p-10 text-center text-[#F7F5F0]">
                  <span className="font-display text-6xl tracking-[0.18em]">
                    {PROFILE.monogram}
                  </span>
                  <span className="mt-4 text-xs tracking-[0.26em] uppercase text-[#C7C7C7]">
                    {PROFILE.displayName}
                  </span>
                </div>
              )}

              {/* Subtle bottom frame caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080808]/75 via-[#080808]/25 to-transparent px-5 pb-4 pt-12">
                <p className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#F7F5F0]/90">
                  Cheryl Ifunanya Okpuruka — Portrait
                </p>
              </div>
            </motion.div>

            {/* Vertical Editorial Caption */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="hidden sm:flex flex-col items-center justify-between py-1 shrink-0"
              aria-hidden="true"
            >
              <span className="h-12 w-px bg-[#080808]/25" />
              <span className="vertical-caption font-sans text-[10px] tracking-[0.32em] uppercase text-[#666666] select-none">
                {PROFILE.verticalCaption}
              </span>
              <span className="h-12 w-px bg-[#080808]/25" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Caption */}
      <div className="mx-auto mt-6 w-full max-w-[1440px] px-6 sm:hidden">
        <p className="border-t border-[#080808]/12 pt-3 font-sans text-[10px] tracking-[0.26em] uppercase text-[#666666]">
          {PROFILE.verticalCaption}
        </p>
      </div>
    </section>
  );
}
