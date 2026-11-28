import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FINAL_SPECIAL_LETTER, LITTLE_LETTERS } from '../data/littleLetters';
import { LetterModal, type ActiveLetterView } from './LetterModal';
import { LettersDeskKitty, type LettersKittyMood } from './LettersDeskKitty';

interface LettersSceneProps {
  onContinue: () => void;
}

const FLOATING_HEARTS = [
  { id: 'llh1', x: '10%', y: '16%', size: 12, delay: 0.2, duration: 5.5, color: '#F4B8CC' },
  { id: 'llh2', x: '87%', y: '14%', size: 11, delay: 1.0, duration: 5.1, color: '#D96B87' },
  { id: 'llh3', x: '12%', y: '62%', size: 11, delay: 1.6, duration: 5.9, color: '#C8B8F4' },
  { id: 'llh4', x: '88%', y: '58%', size: 13, delay: 0.7, duration: 5.6, color: '#F4B8CC' },
];

const TRANSITION_HEARTS = [
  { id: 'llth1', left: '16%', top: '86%', dx: '10vw', dy: '-96vh', delay: 0.04, size: 17, color: '#D96B87' },
  { id: 'llth2', left: '62%', top: '88%', dx: '-10vw', dy: '-100vh', delay: 0.14, size: 15, color: '#F4B8CC' },
  { id: 'llth3', left: '38%', top: '90%', dx: '8vw', dy: '-104vh', delay: 0.08, size: 19, color: '#F6D68B' },
  { id: 'llth4', left: '80%', top: '84%', dx: '-12vw', dy: '-96vh', delay: 0.18, size: 15, color: '#D96B87' },
];

export function LettersScene({ onContinue }: LettersSceneProps) {
  const [introLines, setIntroLines] = useState(0);
  const [openedIds, setOpenedIds] = useState<Record<string, boolean>>({});
  const [activeLetter, setActiveLetter] = useState<ActiveLetterView | null>(null);
  const [finalOpened, setFinalOpened] = useState(false);
  const [kittyMood, setKittyMood] = useState<LettersKittyMood>('waiting');
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const pushTimer = (id: number) => {
    timersRef.current.push(id);
  };

  useEffect(() => {
    const delays = prefersReducedMotion
      ? [100, 220, 340, 460]
      : [350, 1450, 2550, 3650];

    delays.forEach((ms, idx) => {
      pushTimer(
        window.setTimeout(() => {
          setIntroLines(idx + 1);
        }, ms),
      );
    });

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [prefersReducedMotion]);

  const openedCount = LITTLE_LETTERS.filter((l) => openedIds[l.id]).length;
  const allFourOpened = openedCount === LITTLE_LETTERS.length;

  const handleOpenRegularLetter = (letterId: (typeof LITTLE_LETTERS)[number]['id']) => {
    const found = LITTLE_LETTERS.find((l) => l.id === letterId);
    if (!found || isTransitioningOut) return;

    setOpenedIds((prev) => ({ ...prev, [letterId]: true }));
    setKittyMood('reading-letter');
    setActiveLetter({
      id: found.id,
      title: found.title,
      salutation: found.salutation,
      message: found.message,
      signOff: found.signOff,
    });
  };

  const handleOpenFinalLetter = () => {
    if (!allFourOpened || isTransitioningOut) return;
    setFinalOpened(true);
    setKittyMood('reading-letter');
    setActiveLetter({
      id: FINAL_SPECIAL_LETTER.id,
      title: FINAL_SPECIAL_LETTER.title,
      salutation: FINAL_SPECIAL_LETTER.salutation,
      message: FINAL_SPECIAL_LETTER.message,
      signOff: FINAL_SPECIAL_LETTER.signOff,
      isFinal: true,
    });
  };

  const handleCloseModal = () => {
    const closingFinal = activeLetter?.isFinal;
    setActiveLetter(null);

    if (closingFinal || finalOpened) {
      setKittyMood('celebrate-ready');
      return;
    }

    const updatedCount = LITTLE_LETTERS.filter((l) => openedIds[l.id]).length;
    if (updatedCount === LITTLE_LETTERS.length) {
      setKittyMood('bringing-final');
    } else {
      setKittyMood('waiting');
    }
  };

  const handleCelebrateClick = () => {
    if (isTransitioningOut) return;
    setIsTransitioningOut(true);

    pushTimer(
      window.setTimeout(
        () => {
          onContinue();
        },
        prefersReducedMotion ? 320 : 1100,
      ),
    );
  };

  const showCelebrateCta = finalOpened && activeLetter === null && !isTransitioningOut;

  return (
    <main className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-x-hidden px-5 pt-[max(1.1rem,env(safe-area-inset-top))] pb-[max(1.4rem,env(safe-area-inset-bottom))] select-none sm:px-6">
      {/* Cozy Paper-Textured Cream, Blush & Lavender Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              'linear-gradient(172deg, #FFF4F0 0%, #FBE4EE 48%, #E9D9FA 85%, #DCC8F7 100%)',
          }}
        />

        {/* Delicate paper texture */}
        <div
          className="absolute inset-0 opacity-[0.24]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(217, 107, 135, 0.14) 0.7px, transparent 0.7px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Warm lamp glow wash */}
        <motion.div
          className="absolute top-[46%] left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          animate={
            prefersReducedMotion
              ? { opacity: 0.55 }
              : { opacity: [0.46, 0.72, 0.46], scale: [0.96, 1.04, 0.96] }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(circle, rgba(246,214,139,0.5) 0%, rgba(244,184,204,0.36) 58%, transparent 82%)',
          }}
        />

        {/* Tiny floating hearts */}
        {FLOATING_HEARTS.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute"
            style={{ left: heart.x, top: heart.y }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.4 }
                : { opacity: [0.22, 0.65, 0.22], y: [0, -9, 0] }
            }
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex w-full max-w-[420px] flex-1 flex-col items-center justify-between gap-3 py-1"
        animate={{
          opacity: isTransitioningOut ? 0 : activeLetter ? 0.55 : 1,
          y: isTransitioningOut ? -10 : 0,
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Opening Text Header */}
        <header className="flex w-full flex-col items-center text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#25213D]/65">
            LITTLE LETTERS, JUST FOR YOU
          </p>

          <div className="mt-2 flex flex-col items-center space-y-1">
            <motion.p
              initial={false}
              animate={{ opacity: introLines >= 1 ? 1 : 0, y: introLines >= 1 ? 0 : 6 }}
              transition={{ duration: 0.6 }}
              className="font-serif text-[1.12rem] font-semibold italic text-[#D96B87] sm:text-[1.22rem]"
            >
              Before your birthday surprise continues…
            </motion.p>
            <motion.p
              initial={false}
              animate={{ opacity: introLines >= 2 ? 1 : 0, y: introLines >= 2 ? 0 : 6 }}
              transition={{ duration: 0.6 }}
              className="font-sans text-[14px] font-medium text-[#25213D]/90 sm:text-[15px]"
            >
              I wanted to leave you a few little letters.
            </motion.p>
            <motion.p
              initial={false}
              animate={{ opacity: introLines >= 3 ? 1 : 0, y: introLines >= 3 ? 0 : 6 }}
              transition={{ duration: 0.6 }}
              className="font-sans text-[13.5px] font-medium text-[#25213D]/80 sm:text-[14.5px]"
            >
              Not just for today…
            </motion.p>
            <motion.p
              initial={false}
              animate={{ opacity: introLines >= 4 ? 1 : 0, y: introLines >= 4 ? 0 : 6 }}
              transition={{ duration: 0.65 }}
              className="max-w-[305px] font-serif text-[1.1rem] leading-snug font-semibold text-[#25213D] sm:text-[1.2rem]"
              style={{ textWrap: 'balance' }}
            >
              But for the days when you need a little extra love. ♡
            </motion.p>
          </div>
        </header>

        {/* Cozy Writing Desk Vignette: Heart Lamp + Kitty + Pen + 4 Interactive Envelopes */}
        <section
          aria-label="Letter-writing desk"
          className="relative flex w-full flex-col items-center"
        >
          {/* Desk Top Row: Heart-Shaped Lamp + Pen + Kitty */}
          <div className="relative z-10 -mb-2.5 flex w-full max-w-[320px] items-end justify-between px-3">
            {/* Glowing Heart-Shaped Lamp */}
            <div aria-hidden="true" className="relative flex flex-col items-center">
              <motion.div
                className="pointer-events-none absolute -top-2 h-14 w-14 rounded-full blur-md"
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.65 }
                    : { opacity: [0.5, 0.85, 0.5], scale: [0.95, 1.08, 0.95] }
                }
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  background:
                    'radial-gradient(circle, rgba(246,214,139,0.8) 0%, rgba(244,184,204,0.35) 65%, transparent 85%)',
                }}
              />
              <svg width="46" height="64" viewBox="0 0 46 64" className="relative drop-shadow-xs">
                {/* Heart lampshade */}
                <path
                  d="M23 36 C21.8 36 20.8 35.6 20 34.9 C10.5 26.8 4.5 21.5 4.5 14.5 C4.5 9.2 8.7 5 14 5 C17.1 5 20.1 6.5 23 8.9 C25.9 6.5 28.9 5 32 5 C37.3 5 41.5 9.2 41.5 14.5 C41.5 21.5 35.5 26.8 26 34.9 C25.2 35.6 24.2 36 23 36 Z"
                  fill="#FFF4F0"
                  stroke="#F6D68B"
                  strokeWidth="2"
                />
                {/* Warm inner glow */}
                <circle cx="23" cy="18" r="5" fill="#F6D68B" fillOpacity="0.65" />
                {/* Lamp stand & base */}
                <line x1="23" y1="36" x2="23" y2="56" stroke="#C8A27A" strokeWidth="2.6" strokeLinecap="round" />
                <ellipse cx="23" cy="58" rx="12" ry="3.5" fill="#E8C6B0" stroke="#FFF4F0" strokeWidth="1" />
              </svg>
            </div>

            {/* Cute Pen resting on the desk */}
            <div aria-hidden="true" className="mb-3 -rotate-12">
              <svg width="42" height="14" viewBox="0 0 44 14" className="drop-shadow-2xs">
                <rect x="6" y="4.5" width="28" height="5" rx="2.5" fill="#D96B87" />
                <rect x="26" y="4.5" width="8" height="5" rx="1.5" fill="#F6D68B" />
                <polygon points="6,4.5 1,7 6,9.5" fill="#FFF4F0" />
              </svg>
            </div>

            {/* Familiar Male Kitty beside the letters */}
            <LettersDeskKitty mood={kittyMood} />
          </div>

          {/* Warm Writing Desk Surface holding the 4 Envelopes */}
          <div
            className="relative z-20 w-full rounded-3xl border border-[#FFF4F0]/90 p-3.5 shadow-[0_14px_30px_-12px_rgba(37,33,61,0.18)] sm:p-4"
            style={{
              background: 'linear-gradient(175deg, rgba(255,246,242,0.92) 0%, rgba(251,232,240,0.88) 100%)',
            }}
          >
            {/* Subtle progress counter */}
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="font-sans text-[11px] font-medium text-[#25213D]/65">
                Tap an envelope to read
              </span>
              <span className="font-sans text-[11px] font-semibold tracking-wide text-[#D96B87]">
                {openedCount} / 4 opened
              </span>
            </div>

            {/* Four Tappable Envelopes (2x2 Mobile Grid) */}
            <div className="grid grid-cols-2 gap-3">
              {LITTLE_LETTERS.map((letter) => {
                const isOpened = Boolean(openedIds[letter.id]);

                return (
                  <motion.button
                    key={letter.id}
                    type="button"
                    onClick={() => handleOpenRegularLetter(letter.id)}
                    whileTap={{ scale: 0.96 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    aria-label={letter.title}
                    className="group relative flex min-h-[92px] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-2xl border p-3 text-center shadow-xs transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#D96B87]"
                    style={{
                      background: isOpened
                        ? 'linear-gradient(170deg, #FFFBF9 0%, #F7EFFD 100%)'
                        : 'linear-gradient(170deg, #FFFDFC 0%, #FCEEF4 100%)',
                      borderColor: isOpened
                        ? 'rgba(200, 184, 244, 0.7)'
                        : 'rgba(244, 184, 204, 0.75)',
                    }}
                  >
                    {/* Envelope Flap & Wax Heart Seal */}
                    <div aria-hidden="true" className="relative flex w-full items-center justify-center pt-0.5">
                      <svg width="40" height="26" viewBox="0 0 42 28" className="drop-shadow-2xs">
                        <rect
                          x="2"
                          y="4"
                          width="38"
                          height="22"
                          rx="3.5"
                          fill="#FFF4F0"
                          stroke={isOpened ? '#C8B8F4' : '#F4B8CC'}
                          strokeWidth="1.5"
                        />
                        {isOpened ? (
                          <path
                            d="M3 5L21 0L39 5"
                            fill="#F7EFFD"
                            stroke="#C8B8F4"
                            strokeWidth="1.3"
                            strokeLinejoin="round"
                          />
                        ) : (
                          <path
                            d="M3 5L21 16L39 5"
                            fill="none"
                            stroke="#D96B87"
                            strokeOpacity="0.55"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                          />
                        )}
                        <circle
                          cx="21"
                          cy="14.5"
                          r="4"
                          fill={isOpened ? '#C8B8F4' : '#D96B87'}
                        />
                      </svg>
                    </div>

                    <p
                      className="mt-1.5 font-serif text-[13px] leading-tight font-semibold text-[#25213D]"
                      style={{ textWrap: 'balance' }}
                    >
                      {letter.title}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Special Final Envelope brought out by kitty after all 4 letters are opened */}
            <AnimatePresence>
              {allFourOpened && (
                <motion.div
                  key="final-special-envelope"
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-3.5"
                >
                  <motion.button
                    type="button"
                    onClick={handleOpenFinalLetter}
                    whileTap={{ scale: 0.97 }}
                    animate={
                      !finalOpened && !prefersReducedMotion
                        ? { scale: [1, 1.02, 1] }
                        : { scale: 1 }
                    }
                    transition={{
                      duration: 2.2,
                      repeat: !finalOpened && !prefersReducedMotion ? Infinity : 0,
                      ease: 'easeInOut',
                    }}
                    className="relative flex min-h-[58px] w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border px-4 py-3 text-center shadow-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#D96B87]"
                    style={{
                      background:
                        'linear-gradient(135deg, #FFF4F0 0%, #FBE2EC 55%, #EFE3FC 100%)',
                      borderColor: 'rgba(217, 107, 135, 0.55)',
                    }}
                  >
                    <svg width="26" height="20" viewBox="0 0 28 22" aria-hidden="true">
                      <rect
                        x="1"
                        y="2"
                        width="26"
                        height="18"
                        rx="3"
                        fill="#FFF4F0"
                        stroke="#D96B87"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M2 3L14 12.5L26 3"
                        fill="none"
                        stroke="#D96B87"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                      <circle cx="14" cy="11.5" r="2.8" fill="#F6D68B" stroke="#D96B87" strokeWidth="1" />
                    </svg>

                    <span className="font-serif text-[1.06rem] font-semibold italic text-[#D96B87]">
                      {FINAL_SPECIAL_LETTER.title}
                    </span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Bottom Navigation Finale after final letter */}
        <div className="relative z-20 flex min-h-[92px] w-full flex-col items-center justify-center text-center">
          <AnimatePresence>
            {showCelebrateCta && (
              <motion.div
                key="letters-celebrate-cta"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col items-center"
              >
                <p
                  className="mb-3 font-serif text-[1.18rem] font-semibold italic text-[#25213D]"
                  style={{ textWrap: 'balance' }}
                >
                  Ready for your birthday celebration, my love?
                </p>

                <div className="relative flex w-full justify-center">
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-10 -inset-y-1 rounded-full blur-xl"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(244,184,204,0.75) 0%, rgba(246,214,139,0.45) 60%, transparent 80%)',
                      }}
                      animate={{
                        opacity: [0.55, 0.92, 0.55],
                        scale: [0.96, 1.04, 0.96],
                      }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}

                  <motion.button
                    type="button"
                    onClick={handleCelebrateClick}
                    whileTap={{ scale: 0.97 }}
                    className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-8 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87]"
                    style={{
                      background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                      boxShadow:
                        '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                    }}
                  >
                    <span className="whitespace-nowrap">Let&apos;s celebrate, Mishuu ♡</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Handwritten Letter Slide-Out Modal */}
      <LetterModal letter={activeLetter} onClose={handleCloseModal} />

      {/* Smooth Transition Overlay */}
      {isTransitioningOut && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {TRANSITION_HEARTS.map((item) => (
            <motion.div
              key={item.id}
              style={{ left: item.left, top: item.top }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.6 }}
              animate={{
                x: item.dx,
                y: item.dy,
                opacity: [0, 0.95, 0.8, 0],
                scale: [0.7, 1.15, 0.85],
              }}
              transition={{
                duration: 1.1,
                delay: item.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute"
            >
              <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
                <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
