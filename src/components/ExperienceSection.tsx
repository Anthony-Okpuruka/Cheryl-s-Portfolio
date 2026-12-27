import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    '01': true,
    '02': true,
  });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const toggleEntry = (num: string) => {
    setExpanded((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <section
      id="experience"
      className="relative bg-[#080808] text-[#F7F5F0] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="pb-14 lg:pb-20 border-b border-[#FFFFFF]/15"
        >
          <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#929292]">
            03 · Professional Experience
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-[-0.02em] text-[#FFFFFF] max-w-3xl">
            Experience &amp; Professional Journey
          </h2>
        </motion.div>

        {/* Vertical Editorial Timeline */}
        <div ref={timelineRef} className="relative mt-14 lg:mt-20">
          {/* Background guide rail (desktop & tablet) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[112px] lg:left-[148px] top-2 bottom-2 w-px bg-[#FFFFFF]/12"
          />
          {/* Animated scroll-progression line */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { scaleY: lineScaleY }}
            className="hidden md:block absolute left-[112px] lg:left-[148px] top-2 bottom-2 w-px origin-top bg-[#F7F5F0]/75"
          />

          <div className="space-y-16 lg:space-y-24">
            {EXPERIENCES.map((entry, idx) => {
              const isOpen = Boolean(expanded[entry.number]);
              return (
                <motion.article
                  key={entry.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-[112px_1fr] lg:grid-cols-[148px_1fr] gap-6 md:gap-0"
                >
                  {/* Oversized Numerical Marker */}
                  <div className="flex items-center justify-between md:block md:pr-8">
                    <span className="font-display text-5xl sm:text-6xl lg:text-7xl leading-none text-[#FFFFFF]/22 tabular-nums">
                      {entry.number}
                    </span>
                    <span className="md:hidden font-sans text-xs tracking-[0.18em] uppercase text-[#C7C7C7]">
                      {entry.period}
                    </span>
                  </div>

                  {/* Timeline Node + Content Body */}
                  <div className="relative md:pl-12 lg:pl-16">
                    {/* Crisp geometric square node on timeline rail */}
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute -left-[4.5px] top-3 h-2.5 w-2.5 border border-[#F7F5F0] bg-[#080808]"
                    />

                    <div className="border border-[#FFFFFF]/12 bg-[#111111] p-7 sm:p-10 lg:p-12 transition-colors duration-300 hover:border-[#FFFFFF]/25">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <p className="hidden md:block font-sans text-xs tracking-[0.22em] uppercase text-[#929292]">
                            {entry.period}
                          </p>
                          <h3 className="md:mt-3 font-display text-2xl sm:text-3xl lg:text-4xl tracking-[0.02em] text-[#FFFFFF]">
                            {entry.organization}
                          </h3>
                          <p className="mt-2 font-editorial italic text-xl sm:text-2xl text-[#C7C7C7]">
                            {entry.role}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleEntry(entry.number)}
                          aria-expanded={isOpen}
                          aria-controls={`experience-details-${entry.number}`}
                          className="inline-flex h-10 items-center gap-2 self-start border border-[#FFFFFF]/20 px-4 text-[11px] tracking-[0.2em] uppercase text-[#F7F5F0] transition-colors hover:bg-[#F7F5F0] hover:text-[#080808] cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>{isOpen ? 'Hide Details' : 'View Details'}</span>
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <p className="mt-6 max-w-2xl font-sans text-sm sm:text-[15px] leading-[1.75] text-[#C7C7C7]">
                        {entry.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`experience-details-${entry.number}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-7 space-y-3.5 border-t border-[#FFFFFF]/12 pt-7">
                              {entry.highlights.map((bullet, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-4 font-sans text-sm sm:text-[15px] leading-[1.7] text-[#E6E4DE]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2.5 block h-px w-4 shrink-0 bg-[#929292]"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
