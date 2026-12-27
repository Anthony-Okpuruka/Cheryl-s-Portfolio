import { motion } from 'framer-motion';
import { EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative bg-[#F7F5F0] text-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Editorial Academic Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#666666]">
                04 · Academic Foundation
              </p>

              <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.02em] text-[#080808]">
                Education
              </h2>

              <div className="mt-10 border-t border-[#080808]/18 pt-9">
                <p className="font-sans text-xs tracking-[0.24em] uppercase text-[#666666] tabular-nums">
                  {EDUCATION.period} · {EDUCATION.location}
                </p>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl tracking-[0.02em] text-[#080808]">
                  {EDUCATION.institution}
                </h3>

                <p className="mt-3 font-editorial italic text-2xl sm:text-3xl text-[#2A2A2A]">
                  {EDUCATION.degree}
                </p>

                <p className="mt-6 max-w-xl font-sans text-sm sm:text-[15px] leading-[1.8] text-[#4A4A4A]">
                  {EDUCATION.note}
                </p>
              </div>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[#080808]/15 pt-7">
              <div>
                <dt className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#777777]">
                  Qualification
                </dt>
                <dd className="mt-2 font-display text-lg text-[#080808]">
                  LL.B. (Bachelor of Laws)
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#777777]">
                  Tenure
                </dt>
                <dd className="mt-2 font-display text-lg text-[#080808] tabular-nums">
                  2021 – 2026
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right: Bespoke Monochrome Architectural Elevation Artwork */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between border border-[#080808]/15 bg-[#EFECE5] p-6 sm:p-10"
          >
            <div className="flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#666666] pb-4 border-b border-[#080808]/12">
              <span>Architectural Study</span>
              <span className="tabular-nums">Enugu · Nigeria</span>
            </div>

            {/* Fine-Art Classical University Colonnade SVG Elevation */}
            <div className="my-6 flex-1 flex items-center justify-center">
              <svg
                viewBox="0 0 640 440"
                className="w-full h-auto max-h-[380px] text-[#080808]"
                role="img"
                aria-label="Monochrome architectural elevation drawing of a classical university faculty colonnade"
              >
                <defs>
                  <linearGradient id="archSky" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#E7E3DA" />
                    <stop offset="100%" stopColor="#F5F2EB" />
                  </linearGradient>
                  <linearGradient id="columnShade" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1B1B1B" />
                    <stop offset="35%" stopColor="#2E2E2E" />
                    <stop offset="72%" stopColor="#141414" />
                    <stop offset="100%" stopColor="#080808" />
                  </linearGradient>
                  <pattern
                    id="archHatch"
                    width="8"
                    height="8"
                    patternTransform="rotate(45 0 0)"
                    patternUnits="userSpaceOnUse"
                  >
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#080808" strokeWidth="0.6" opacity="0.16" />
                  </pattern>
                </defs>

                {/* Architectural Drawing Frame */}
                <rect x="8" y="8" width="624" height="424" fill="url(#archSky)" stroke="#080808" strokeWidth="1" strokeOpacity="0.22" />

                {/* Subtle Architectural Proportion Lines */}
                <line x1="320" y1="24" x2="320" y2="416" stroke="#080808" strokeWidth="0.5" strokeDasharray="4 6" opacity="0.2" />
                <line x1="40" y1="142" x2="600" y2="142" stroke="#080808" strokeWidth="0.5" opacity="0.18" />

                {/* Classical Triangular Pediment */}
                <polygon
                  points="320,44 96,128 544,128"
                  fill="#080808"
                  fillOpacity="0.06"
                  stroke="#080808"
                  strokeWidth="1.6"
                />
                <polygon
                  points="320,58 130,122 510,122"
                  fill="url(#archHatch)"
                  stroke="#080808"
                  strokeWidth="1"
                />
                {/* Tympanum Emblem Circle */}
                <circle cx="320" cy="96" r="14" fill="#F7F5F0" stroke="#080808" strokeWidth="1.2" />
                <circle cx="320" cy="96" r="8" fill="none" stroke="#080808" strokeWidth="0.8" />

                {/* Entablature & Frieze */}
                <rect x="92" y="128" width="456" height="14" fill="#151515" />
                <rect x="104" y="142" width="432" height="22" fill="#F7F5F0" stroke="#080808" strokeWidth="1.2" />
                <text
                  x="320"
                  y="157"
                  textAnchor="middle"
                  fontSize="9"
                  letterSpacing="5.5"
                  fill="#080808"
                  fontFamily="Manrope, sans-serif"
                >
                  FACULTY OF LAW · LL.B.
                </text>
                <rect x="98" y="164" width="444" height="8" fill="#151515" />

                {/* Deep Recessed Portico Shadow Backdrop */}
                <rect x="122" y="172" width="396" height="196" fill="#0D0D0D" fillOpacity="0.86" />

                {/* Arched Entryway inside Portico */}
                <path
                  d="M 278 368 L 278 242 A 42 42 0 0 1 362 242 L 362 368 Z"
                  fill="#1C1C1C"
                  stroke="#F7F5F0"
                  strokeWidth="0.8"
                  strokeOpacity="0.4"
                />
                <line x1="320" y1="200" x2="320" y2="368" stroke="#F7F5F0" strokeWidth="0.8" strokeOpacity="0.35" />

                {/* Six Fluted Classical Columns */}
                {[142, 206, 266, 374, 434, 498].map((cx) => (
                  <g key={cx}>
                    {/* Capital */}
                    <rect x={cx - 18} y="172" width="36" height="8" fill="#F7F5F0" stroke="#080808" strokeWidth="1.1" />
                    <rect x={cx - 14} y="180" width="28" height="6" fill="#DCD8CE" stroke="#080808" strokeWidth="0.9" />
                    {/* Shaft */}
                    <rect x={cx - 12} y="186" width="24" height="170" fill="#F7F5F0" stroke="#080808" strokeWidth="1.1" />
                    {/* Fluting vertical lines */}
                    <line x1={cx - 6} y1="186" x2={cx - 6} y2="356" stroke="#080808" strokeWidth="0.7" opacity="0.45" />
                    <line x1={cx} y1="186" x2={cx} y2="356" stroke="#080808" strokeWidth="0.8" opacity="0.55" />
                    <line x1={cx + 6} y1="186" x2={cx + 6} y2="356" stroke="#080808" strokeWidth="0.7" opacity="0.45" />
                    {/* Right-side column shadow */}
                    <rect x={cx + 7} y="186" width="5" height="170" fill="url(#columnShade)" opacity="0.22" />
                    {/* Base */}
                    <rect x={cx - 16} y="356" width="32" height="6" fill="#DCD8CE" stroke="#080808" strokeWidth="0.9" />
                    <rect x={cx - 19} y="362" width="38" height="6" fill="#F7F5F0" stroke="#080808" strokeWidth="1.1" />
                  </g>
                ))}

                {/* Stepped Stylobate Plinth */}
                <rect x="96" y="368" width="448" height="10" fill="#F7F5F0" stroke="#080808" strokeWidth="1.2" />
                <rect x="82" y="378" width="476" height="11" fill="#E9E5DC" stroke="#080808" strokeWidth="1.2" />
                <rect x="68" y="389" width="504" height="12" fill="#151515" />
              </svg>
            </div>

            <div className="flex items-center justify-between text-[11px] font-editorial italic text-[#4A4A4A] pt-4 border-t border-[#080808]/12">
              <span>Fig. 01 — Godfrey Okoye University</span>
              <span>Bachelor of Laws</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
