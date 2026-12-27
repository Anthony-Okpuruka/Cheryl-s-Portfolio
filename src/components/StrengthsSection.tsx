import { motion } from 'framer-motion';
import { STRENGTHS } from '../data/portfolioData';

export function StrengthsSection() {
  return (
    <section
      id="strengths"
      className="relative bg-[#F7F5F0] text-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Title Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#666666]">
              06 · Professional Strengths
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.08] tracking-[-0.02em] text-[#080808]">
              Principles Behind My Work
            </h2>
            <p className="mt-6 font-editorial italic text-xl leading-[1.6] text-[#4A4A4A]">
              Consistency in small details builds enduring trust in legal and administrative environments.
            </p>
          </motion.div>

          {/* Typography-Led Principles List */}
          <div className="lg:col-span-8 border-t border-[#080808]/18">
            {STRENGTHS.map((strength, idx) => (
              <motion.div
                key={strength.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group border-b border-[#080808]/15 py-8 sm:py-9 transition-colors duration-300 hover:bg-[#FFFFFF]/70 px-3 sm:px-5 -mx-3 sm:-mx-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                  <span className="sm:col-span-2 font-editorial italic text-2xl text-[#777777] transition-colors duration-300 group-hover:text-[#080808]">
                    {strength.index}.
                  </span>
                  <div className="sm:col-span-10 transition-transform duration-300 group-hover:translate-x-1">
                    <h3 className="font-display text-xl sm:text-2xl leading-[1.3] text-[#080808]">
                      {strength.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-sm sm:text-[15px] leading-[1.7] text-[#555555]">
                      {strength.elaboration}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
