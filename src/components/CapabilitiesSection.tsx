import { motion } from 'framer-motion';
import { CAPABILITIES } from '../data/portfolioData';

export function CapabilitiesSection() {
  return (
    <section
      id="expertise"
      className="relative bg-[#F7F5F0] text-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-14 lg:pb-16 border-b border-[#080808]/18">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#666666]">
              02 · Areas of Expertise
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-[-0.02em] text-[#080808]">
              Professional Capabilities
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 font-sans text-sm sm:text-[15px] leading-[1.75] text-[#4A4A4A] max-w-md lg:justify-self-end"
          >
            Structured legal research, documentation support, administrative precision, and modern workflow readiness developed through academic training and practice exposure.
          </motion.p>
        </div>

        {/* Architectural Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-[#080808]/12">
          {CAPABILITIES.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.18 }}
              transition={{
                duration: 0.65,
                delay: (idx % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              data-cursor="expand"
              className="group relative border-b border-r border-[#080808]/12 p-8 sm:p-10 lg:p-11 transition-colors duration-300 hover:bg-[#FFFFFF]"
            >
              {/* Expanding top accent hairline on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-[#080808] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-4xl sm:text-5xl font-normal text-[#080808]/25 transition-colors duration-300 group-hover:text-[#080808] tabular-nums">
                    {item.number}
                  </span>
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#777777] opacity-75 transition-opacity duration-300 group-hover:opacity-100">
                    Capability
                  </span>
                </div>

                <h3 className="mt-8 font-sans text-sm sm:text-[15px] font-semibold tracking-[0.16em] uppercase text-[#080808]">
                  {item.title}
                </h3>

                <p className="mt-4 font-sans text-sm sm:text-[15px] leading-[1.75] text-[#4A4A4A] transition-colors duration-300 group-hover:text-[#151515]">
                  {item.description}
                </p>

                <div className="mt-7 pt-4 border-t border-[#080808]/10">
                  <p className="font-editorial italic text-base text-[#666666] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#080808]">
                    {item.focus}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Professional Scope Clarification Note */}
        <p className="mt-8 font-sans text-xs leading-relaxed text-[#666666] max-w-3xl">
          Note: These capabilities reflect Law graduate training in legal research, documentation assistance, administrative support, and legal operations. They do not constitute independent legal representation or authorised legal practice.
        </p>
      </div>
    </section>
  );
}
