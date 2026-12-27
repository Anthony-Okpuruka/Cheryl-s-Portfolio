import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { ABOUT_PARAGRAPHS, CAREER_INTERESTS, PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#080808] text-[#F7F5F0] py-24 sm:py-32 lg:py-40 border-t border-[#FFFFFF]/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Architectural Typographic "CO" Monogram & Archival Index */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#929292]">
              01 · Profile
            </p>

            {/* Bespoke Architectural Monogram Plate */}
            <div className="mt-8 border border-[#FFFFFF]/15 bg-[#101010] p-8 sm:p-10">
              <div className="relative flex aspect-square flex-col items-center justify-center border border-[#FFFFFF]/10 px-6">
                {/* Architectural corner registration hairlines */}
                <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-[#FFFFFF]/35" />
                <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-[#FFFFFF]/35" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#FFFFFF]/35" />
                <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#FFFFFF]/35" />

                {/* Fine geometric balance line */}
                <span className="mb-6 block h-px w-12 bg-[#FFFFFF]/25" />
                <span className="font-display text-7xl sm:text-8xl tracking-[0.12em] text-[#F7F5F0] leading-none pl-2">
                  {PROFILE.monogram}
                </span>
                <span className="mt-6 block h-px w-12 bg-[#FFFFFF]/25" />

                <span className="mt-6 font-editorial italic text-base tracking-[0.06em] text-[#C7C7C7] text-center">
                  Cheryl Ifunanya Okpuruka
                </span>
              </div>

              <dl className="mt-7 space-y-3 border-t border-[#FFFFFF]/10 pt-6 text-xs">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="tracking-[0.2em] uppercase text-[#929292]">Location</dt>
                  <dd className="text-right text-[#F7F5F0]">Port Harcourt, Nigeria</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="tracking-[0.2em] uppercase text-[#929292]">Degree</dt>
                  <dd className="text-right text-[#F7F5F0]">Bachelor of Laws (LL.B.)</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="tracking-[0.2em] uppercase text-[#929292]">Affiliation</dt>
                  <dd className="text-right text-[#F7F5F0]">ACArb · NICArb</dd>
                </div>
              </dl>

              <div className="mt-7 pt-5 border-t border-[#FFFFFF]/10">
                <MagneticButton
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full min-h-[44px] items-center justify-center gap-2.5 border border-[#F7F5F0]/30 px-5 py-3 font-sans text-[11px] tracking-[0.2em] uppercase text-[#F7F5F0] transition-colors duration-200 hover:bg-[#F7F5F0] hover:text-[#080808] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>View Curriculum Vitae</span>
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Biography */}
          <div className="lg:col-span-8 lg:pl-6">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[3.4rem] leading-[1.12] tracking-[-0.015em] text-[#FFFFFF] max-w-3xl"
            >
              An approach grounded in knowledge, precision and professionalism.
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="my-10 h-px w-full origin-left bg-[#FFFFFF]/15"
            />

            <div className="max-w-2xl space-y-6 font-sans text-[15px] sm:text-base leading-[1.85] tracking-[0.01em] text-[#D8D6D0]">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 * index,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={
                    index === 0
                      ? 'first-letter:font-display first-letter:text-5xl first-letter:leading-[0.85] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#FFFFFF]'
                      : ''
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Unboxed Editorial Career Interests Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-14 border-t border-[#FFFFFF]/15 pt-8"
            >
              <p className="font-sans text-[11px] tracking-[0.26em] uppercase text-[#929292]">
                Career Focus &amp; Interests
              </p>
              <p className="mt-4 font-editorial text-xl sm:text-2xl leading-[1.6] text-[#F7F5F0]">
                {CAREER_INTERESTS.map((interest, idx) => (
                  <span key={interest}>
                    {interest}
                    {idx < CAREER_INTERESTS.length - 1 && (
                      <span className="mx-3 text-[#666666]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
