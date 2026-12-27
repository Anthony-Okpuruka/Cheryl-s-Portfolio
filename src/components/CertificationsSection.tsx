import { motion } from 'framer-motion';
import { CERTIFICATIONS } from '../data/portfolioData';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative bg-[#080808] text-[#F7F5F0] py-24 sm:py-32 lg:py-40 border-t border-[#FFFFFF]/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 lg:pb-16 border-b border-[#FFFFFF]/15"
        >
          <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#929292]">
            05 · Credentials &amp; Continuous Learning
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-[-0.02em] text-[#FFFFFF] max-w-3xl">
            Certifications &amp; Professional Development
          </h2>
        </motion.div>

        {/* Editorial Horizontal Ledger */}
        <div className="divide-y divide-[#FFFFFF]/12 border-b border-[#FFFFFF]/12">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 py-10 sm:py-12 transition-colors duration-300 hover:bg-[#111111]/80 px-2 sm:px-4 -mx-2 sm:-mx-4"
            >
              {/* Index */}
              <div className="lg:col-span-2 flex items-baseline justify-between lg:block">
                <span className="font-display text-3xl sm:text-4xl text-[#FFFFFF]/30 transition-colors duration-300 group-hover:text-[#FFFFFF] tabular-nums">
                  {cert.number}.
                </span>
                <span className="lg:hidden font-sans text-xs tracking-[0.2em] uppercase text-[#C7C7C7]">
                  {cert.date}
                </span>
              </div>

              {/* Prominent Certification Title & Details */}
              <div className="lg:col-span-7 transition-transform duration-300 group-hover:translate-x-1.5">
                <h3 className="font-display text-2xl sm:text-3xl leading-[1.2] tracking-[0.01em] text-[#FFFFFF]">
                  {cert.title}
                </h3>
                <p className="mt-3 font-sans text-xs tracking-[0.2em] uppercase text-[#C7C7C7]">
                  {cert.issuer}
                </p>
                {cert.details && (
                  <p className="mt-3 max-w-2xl font-sans text-sm sm:text-[15px] leading-[1.7] text-[#9E9E9E]">
                    {cert.details}
                  </p>
                )}
              </div>

              {/* Completion Date / Year */}
              <div className="hidden lg:flex lg:col-span-3 items-start justify-end text-right">
                <span className="font-editorial italic text-xl text-[#C7C7C7] tabular-nums">
                  {cert.date}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
