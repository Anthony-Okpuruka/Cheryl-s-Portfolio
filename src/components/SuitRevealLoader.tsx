import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface SuitRevealLoaderProps {
  isVisible: boolean;
  isQuickMode: boolean;
  onComplete: () => void;
}

type Stage = 'monogram' | 'tailor' | 'opening' | 'identity' | 'exit';

export function SuitRevealLoader({
  isVisible,
  isQuickMode,
  onComplete,
}: SuitRevealLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>('monogram');

  useEffect(() => {
    if (!isVisible) return;

    if (prefersReducedMotion) {
      setStage('identity');
      const finishTimer = window.setTimeout(() => {
        onComplete();
      }, 320);
      return () => window.clearTimeout(finishTimer);
    }

    if (isQuickMode) {
      setStage('opening');
      const tIdentity = window.setTimeout(() => setStage('identity'), 300);
      const tExit = window.setTimeout(() => setStage('exit'), 820);
      const tDone = window.setTimeout(() => onComplete(), 1120);
      return () => {
        window.clearTimeout(tIdentity);
        window.clearTimeout(tExit);
        window.clearTimeout(tDone);
      };
    }

    setStage('monogram');
    const tTailor = window.setTimeout(() => setStage('tailor'), 420);
    const tOpen = window.setTimeout(() => setStage('opening'), 980);
    const tIdentity = window.setTimeout(() => setStage('identity'), 1450);
    const tExit = window.setTimeout(() => setStage('exit'), 2380);
    const tDone = window.setTimeout(() => onComplete(), 2820);

    return () => {
      window.clearTimeout(tTailor);
      window.clearTimeout(tOpen);
      window.clearTimeout(tIdentity);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [isVisible, isQuickMode, prefersReducedMotion, onComplete]);

  const isSuitOpen = stage === 'opening' || stage === 'identity' || stage === 'exit';
  const showSuitDetails = stage === 'tailor' || isSuitOpen;
  const showIdentity = stage === 'identity' || stage === 'exit';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Cheryl Okpuruka portfolio introduction"
          initial={{ opacity: 1 }}
          animate={{
            opacity: stage === 'exit' ? 0 : 1,
            scale: stage === 'exit' ? 1.02 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden bg-[#F7F5F0] select-none"
        >
          {/* Underlying Warm Ivory Layer with Editorial Identity Reveal */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F7F5F0] px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={
                showIdentity
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 14 }
              }
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <span className="font-display text-3xl sm:text-5xl md:text-6xl tracking-[0.14em] text-[#080808] font-medium">
                {PROFILE.displayName.toUpperCase()}
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={showIdentity ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="my-5 block h-px w-24 origin-center bg-[#080808]/35"
              />
              <span className="font-sans text-[11px] sm:text-xs tracking-[0.38em] text-[#555555] font-medium">
                {PROFILE.navSubtitle}
              </span>
            </motion.div>
          </div>

          {/* Left Tailored Black Suit Jacket Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: isSuitOpen ? '-102%' : '0%' }}
            transition={{
              duration: isQuickMode ? 0.65 : 0.95,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="suit-fabric absolute inset-y-0 left-0 w-1/2 overflow-hidden shadow-[12px_0_48px_rgba(0,0,0,0.65)]"
          >
            {/* Subtle directional fabric lighting */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #050505 0%, #0D0D0D 68%, #161616 96%, #0A0A0A 100%)',
              }}
            />

            {/* Architectural Tailored Left Lapel & Collar SVG */}
            <motion.svg
              initial={{ opacity: 0 }}
              animate={{ opacity: showSuitDetails ? 1 : 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              viewBox="0 0 600 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="leftLapelSheen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E1E1E" />
                  <stop offset="55%" stopColor="#121212" />
                  <stop offset="100%" stopColor="#090909" />
                </linearGradient>
                <linearGradient id="leftShirtV" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E6E3DC" />
                  <stop offset="100%" stopColor="#F7F5F0" />
                </linearGradient>
              </defs>

              {/* Crisp ivory collar/shirt glimpse at upper neckline */}
              <polygon
                points="515,0 600,0 600,490 568,450"
                fill="url(#leftShirtV)"
                opacity="0.92"
              />
              {/* Crisp shirt collar crease */}
              <line
                x1="542"
                y1="0"
                x2="596"
                y2="215"
                stroke="#C7C7C7"
                strokeWidth="1.5"
                opacity="0.65"
              />

              {/* Tailored Notched Satin-Edge Left Lapel */}
              <polygon
                points="515,0 442,0 388,210 446,248 398,278 588,520 600,520 600,486"
                fill="url(#leftLapelSheen)"
                stroke="#2E2E2E"
                strokeWidth="1.2"
              />

              {/* Lapel roll inner highlight & pick stitching */}
              <path
                d="M 448 0 L 398 206 L 452 246 L 408 278 L 590 512"
                fill="none"
                stroke="#3A3A3A"
                strokeWidth="1"
                strokeDasharray="3 5"
                opacity="0.7"
              />

              {/* Breast welt pocket (tailored line) */}
              <line
                x1="215"
                y1="408"
                x2="352"
                y2="394"
                stroke="#2A2A2A"
                strokeWidth="2.5"
              />
              <line
                x1="215"
                y1="413"
                x2="352"
                y2="399"
                stroke="#040404"
                strokeWidth="2"
              />

              {/* Subtle waist dart shaping line */}
              <path
                d="M 332 455 Q 355 680 338 960"
                fill="none"
                stroke="#1F1F1F"
                strokeWidth="1.2"
                opacity="0.65"
              />

              {/* Center placket vertical edge */}
              <line
                x1="599"
                y1="490"
                x2="599"
                y2="1000"
                stroke="#2C2C2C"
                strokeWidth="2"
              />

              {/* Single tailored horn button & buttonhole at center waist */}
              <circle
                cx="574"
                cy="558"
                r="13"
                fill="#111111"
                stroke="#3A3A3A"
                strokeWidth="1.4"
              />
              <circle cx="574" cy="558" r="8.5" fill="none" stroke="#262626" strokeWidth="1" />
              <circle cx="571.5" cy="555.5" r="1.2" fill="#4A4A4A" />
              <circle cx="576.5" cy="555.5" r="1.2" fill="#4A4A4A" />
              <circle cx="571.5" cy="560.5" r="1.2" fill="#4A4A4A" />
              <circle cx="576.5" cy="560.5" r="1.2" fill="#4A4A4A" />
            </motion.svg>
          </motion.div>

          {/* Right Tailored Black Suit Jacket Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: isSuitOpen ? '102%' : '0%' }}
            transition={{
              duration: isQuickMode ? 0.65 : 0.95,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="suit-fabric absolute inset-y-0 right-0 w-1/2 overflow-hidden shadow-[-12px_0_48px_rgba(0,0,0,0.65)]"
          >
            {/* Subtle directional fabric lighting */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(270deg, #050505 0%, #0D0D0D 68%, #161616 96%, #0A0A0A 100%)',
              }}
            />

            {/* Architectural Tailored Right Lapel & Collar SVG (Mirrored) */}
            <motion.svg
              initial={{ opacity: 0 }}
              animate={{ opacity: showSuitDetails ? 1 : 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              viewBox="0 0 600 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="rightLapelSheen" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1E1E1E" />
                  <stop offset="55%" stopColor="#121212" />
                  <stop offset="100%" stopColor="#090909" />
                </linearGradient>
                <linearGradient id="rightShirtV" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#E6E3DC" />
                  <stop offset="100%" stopColor="#F7F5F0" />
                </linearGradient>
              </defs>

              {/* Crisp ivory collar/shirt glimpse at upper neckline */}
              <polygon
                points="85,0 0,0 0,490 32,450"
                fill="url(#rightShirtV)"
                opacity="0.92"
              />
              <line
                x1="58"
                y1="0"
                x2="4"
                y2="215"
                stroke="#C7C7C7"
                strokeWidth="1.5"
                opacity="0.65"
              />

              {/* Tailored Notched Satin-Edge Right Lapel */}
              <polygon
                points="85,0 158,0 212,210 154,248 202,278 12,520 0,520 0,486"
                fill="url(#rightLapelSheen)"
                stroke="#2E2E2E"
                strokeWidth="1.2"
              />

              {/* Lapel pick stitching */}
              <path
                d="M 152 0 L 202 206 L 148 246 L 192 278 L 10 512"
                fill="none"
                stroke="#3A3A3A"
                strokeWidth="1"
                strokeDasharray="3 5"
                opacity="0.7"
              />

              {/* Subtle waist dart shaping line */}
              <path
                d="M 268 455 Q 245 680 262 960"
                fill="none"
                stroke="#1F1F1F"
                strokeWidth="1.2"
                opacity="0.65"
              />

              {/* Center placket seam */}
              <line
                x1="1"
                y1="490"
                x2="1"
                y2="1000"
                stroke="#2C2C2C"
                strokeWidth="2"
              />

              {/* Subtle horizontal buttonhole stitching */}
              <line
                x1="14"
                y1="558"
                x2="34"
                y2="558"
                stroke="#303030"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </motion.svg>
          </motion.div>

          {/* Centred "CO" Monogram Crest (appears on black screen before jacket parts) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{
              opacity: isSuitOpen ? 0 : 1,
              scale: isSuitOpen ? 1.06 : 1,
            }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
          >
            <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center border border-[#F7F5F0]/25 bg-[#080808]/95">
              <div className="pointer-events-none absolute inset-1.5 border border-[#F7F5F0]/12" />
              <span className="font-display text-3xl sm:text-4xl tracking-[0.18em] text-[#F7F5F0] pl-1">
                {PROFILE.monogram}
              </span>
            </div>
          </motion.div>

          {/* Accessible, understated Skip control */}
          <button
            type="button"
            onClick={onComplete}
            className="absolute bottom-6 right-6 z-20 px-3 py-2 text-[11px] tracking-[0.25em] uppercase transition-colors cursor-pointer whitespace-nowrap"
            style={{
              color: isSuitOpen ? '#080808' : '#C7C7C7',
            }}
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
