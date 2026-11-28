import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BecameUsKitty } from './BecameUsKitty';
import { MemoryGiftBox } from './MemoryGiftBox';

interface BecameUsSceneProps {
  onContinue: () => void;
}

const SUNSET_STARS = [
  { id: 'bs1', x: '13%', y: '11%', size: 9, delay: 0.2, duration: 4.1, color: '#F6D68B' },
  { id: 'bs2', x: '84%', y: '14%', size: 11, delay: 0.8, duration: 4.5, color: '#FFF4F0' },
  { id: 'bs3', x: '25%', y: '23%', size: 7, delay: 1.4, duration: 3.7, color: '#D96B87' },
  { id: 'bs4', x: '75%', y: '26%', size: 8, delay: 0.5, duration: 4.3, color: '#F6D68B' },
  { id: 'bs5', x: '11%', y: '56%', size: 8, delay: 1.7, duration: 4.0, color: '#C8B8F4' },
  { id: 'bs6', x: '89%', y: '54%', size: 9, delay: 1.0, duration: 4.4, color: '#F4B8CC' },
];

const GLOWING_PARTICLES = [
  { id: 'gp1', x: '19%', y: '34%', size: 4, delay: 0.3, duration: 5.2 },
  { id: 'gp2', x: '79%', y: '36%', size: 3.5, delay: 1.1, duration: 5.6 },
  { id: 'gp3', x: '32%', y: '66%', size: 4, delay: 1.8, duration: 5.0 },
  { id: 'gp4', x: '68%', y: '64%', size: 3.5, delay: 0.7, duration: 5.4 },
  { id: 'gp5', x: '50%', y: '20%', size: 4.5, delay: 1.4, duration: 5.8 },
];

const TRANSITION_HEARTS = [
  { id: 'th1', left: '14%', top: '84%', dx: '12vw', dy: '-98vh', delay: 0.04, size: 18, color: '#D96B87' },
  { id: 'th2', left: '62%', top: '88%', dx: '-10vw', dy: '-102vh', delay: 0.14, size: 16, color: '#F4B8CC' },
  { id: 'th3', left: '36%', top: '90%', dx: '10vw', dy: '-104vh', delay: 0.09, size: 20, color: '#F6D68B' },
  { id: 'th4', left: '80%', top: '82%', dx: '-12vw', dy: '-96vh', delay: 0.2, size: 15, color: '#D96B87' },
  { id: 'th5', left: '24%', top: '92%', dx: '8vw', dy: '-106vh', delay: 0.18, size: 17, color: '#C8B8F4' },
];

export function BecameUsScene({ onContinue }: BecameUsSceneProps) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [giftOpened, setGiftOpened] = useState(false);
  const [finalLineVisible, setFinalLineVisible] = useState(false);
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const pushTimer = (id: number) => {
    timersRef.current.push(id);
  };

  useEffect(() => {
    const delays = prefersReducedMotion
      ? [100, 220, 340, 460, 580, 700]
      : [400, 1650, 2950, 4450, 5850, 7450];

    delays.forEach((ms, idx) => {
      pushTimer(
        window.setTimeout(() => {
          setVisibleLines(idx + 1);
        }, ms),
      );
    });

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [prefersReducedMotion]);

  const handleOpenGift = () => {
    if (giftOpened || isTransitioningOut) return;
    setGiftOpened(true);
    setVisibleLines(6);

    pushTimer(
      window.setTimeout(
        () => {
          setFinalLineVisible(true);
        },
        prefersReducedMotion ? 150 : 750,
      ),
    );
  };

  const handleContinueClick = () => {
    if (isTransitioningOut) return;
    setIsTransitioningOut(true);

    pushTimer(
      window.setTimeout(
        () => {
          onContinue();
        },
        prefersReducedMotion ? 320 : 1150,
      ),
    );
  };

  const showTapHint = visibleLines >= 6 && !giftOpened;
  const showContinueButton = giftOpened && finalLineVisible && !isTransitioningOut;

  return (
    <main className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.35rem,env(safe-area-inset-bottom))] select-none">
      {/* Blush-Pink & Lavender Sunset Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(172deg, #FFF4F0 0%, #FAD8E5 44%, #E3D2FA 80%, #D2BEF5 100%)',
          }}
        />

        {/* Warm romantic sunset horizon glow */}
        <motion.div
          className="absolute top-[38%] left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          animate={
            prefersReducedMotion
              ? { opacity: 0.65 }
              : { opacity: [0.55, 0.82, 0.55], scale: [0.96, 1.05, 0.96] }
          }
          transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(circle, rgba(246,214,139,0.52) 0%, rgba(244,184,204,0.42) 52%, transparent 78%)',
          }}
        />

        {/* Delicate stars */}
        {SUNSET_STARS.map((star) => (
          <motion.div
            key={star.id}
            className="absolute"
            style={{ left: star.x, top: star.y }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.5 }
                : { opacity: [0.22, 0.82, 0.25], y: [0, -5, 0], scale: [0.9, 1.1, 0.9] }
            }
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z"
                fill={star.color}
                fillOpacity="0.82"
              />
            </svg>
          </motion.div>
        ))}

        {/* Tiny glowing dust particles */}
        {GLOWING_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              backgroundColor: '#F6D68B',
              boxShadow: '0 0 10px rgba(246, 214, 139, 0.85)',
            }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.45 }
                : { opacity: [0.2, 0.78, 0.2], y: [0, -10, 0] }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main Mobile-First Content */}
      <motion.div
        className="relative z-10 flex w-full max-w-[420px] flex-1 flex-col items-center justify-between py-1"
        animate={{
          opacity: isTransitioningOut ? 0 : 1,
          y: isTransitioningOut ? -10 : 0,
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top Date Label & Story Reveal */}
        <div className="flex w-full flex-col items-center pt-0.5 text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#25213D]/65">
            28 MAY · THE DAY WE BECAME US
          </p>

          <div className="mt-2 flex min-h-[168px] w-full flex-col items-center justify-start px-1 sm:min-h-[184px]">
            <AnimatePresence mode="wait">
              {!giftOpened ? (
                <motion.div
                  key="pre-gift-story"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center space-y-1.5"
                >
                  <motion.p
                    initial={false}
                    animate={{ opacity: visibleLines >= 1 ? 1 : 0, y: visibleLines >= 1 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="font-serif text-[1.15rem] font-semibold italic text-[#D96B87] sm:text-[1.25rem]"
                  >
                    Then came 28 May…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: visibleLines >= 2 ? 1 : 0, y: visibleLines >= 2 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/88 sm:text-[15px]"
                  >
                    It was my birthday.
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: visibleLines >= 3 ? 1 : 0, y: visibleLines >= 3 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="max-w-[300px] font-sans text-[14px] leading-snug font-medium text-[#25213D]/88 sm:text-[15px]"
                    style={{ textWrap: 'balance' }}
                  >
                    But somehow, you gave me the most beautiful gift.
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: visibleLines >= 4 ? 1 : 0, y: visibleLines >= 4 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/90 sm:text-[15px]"
                  >
                    You confessed…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: visibleLines >= 5 ? 1 : 0, y: visibleLines >= 5 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="max-w-[310px] font-sans text-[14px] leading-snug font-medium text-[#25213D]/88 sm:text-[15px]"
                    style={{ textWrap: 'balance' }}
                  >
                    And suddenly, we weren’t just two people talking anymore.
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{
                      opacity: visibleLines >= 6 ? 1 : 0,
                      scale: visibleLines >= 6 ? 1 : 0.94,
                      y: visibleLines >= 6 ? 0 : 6,
                    }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className="pt-0.5 font-serif text-[1.5rem] leading-none font-semibold text-[#25213D] sm:text-[1.65rem]"
                  >
                    We were <span className="font-bold text-[#D96B87]">US.</span> ♡
                  </motion.p>
                </motion.div>
              ) : (
                <motion.div
                  key="post-gift-memory"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center justify-center pt-3"
                >
                  <p className="font-serif text-[1.55rem] leading-snug font-semibold text-[#25213D] sm:text-[1.75rem]">
                    We were <span className="font-bold italic text-[#D96B87]">US.</span> ♡
                  </p>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: finalLineVisible ? 1 : 0,
                      y: finalLineVisible ? 0 : 10,
                    }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-3 max-w-[315px] font-serif text-[1.2rem] leading-relaxed font-semibold italic text-[#25213D]/92 sm:text-[1.32rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    “The day my birthday became even more special — because it became the beginning of us.”
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Middle Stage: Cozy Bedroom Vignette + 12:00 AM Birthday Clock + Kitty on Bed + Gift Box */}
        <div className="relative flex w-full max-w-[344px] flex-1 items-end justify-center gap-3 pb-4 sm:gap-5">
          {/* Wall Clock at 12:00 AM above the bed (Abhinav's birthday midnight) */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[174px] left-7 z-0 flex flex-col items-center sm:bottom-[192px] sm:left-9"
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : giftOpened
                  ? { scale: [1, 1.07, 1.02], y: [0, -3, 0] }
                  : { y: [0, -2, 0] }
            }
            transition={
              giftOpened
                ? { duration: 1.1, ease: [0.16, 1, 0.3, 1] }
                : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            {/* Warm midnight clock halo */}
            <motion.div
              className="absolute -inset-3 rounded-full blur-md"
              animate={{
                opacity: giftOpened ? 0.85 : 0.45,
                scale: giftOpened ? 1.18 : 1,
              }}
              transition={{ duration: 0.6 }}
              style={{
                background:
                  'radial-gradient(circle, rgba(246,214,139,0.7) 0%, rgba(244,184,204,0.3) 60%, transparent 80%)',
              }}
            />

            {/* Clock face */}
            <div className="relative flex items-center justify-center drop-shadow-[0_6px_14px_rgba(37,33,61,0.12)]">
              <svg width="58" height="58" viewBox="0 0 60 60">
                <circle
                  cx="30"
                  cy="30"
                  r="26"
                  fill="#FFF4F0"
                  stroke="#F6D68B"
                  strokeWidth="3.2"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="22"
                  fill="none"
                  stroke="rgba(217,107,135,0.22)"
                  strokeWidth="1"
                />
                {/* Hour ticks */}
                <line x1="30" y1="9" x2="30" y2="12.5" stroke="#D96B87" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="51" y1="30" x2="47.5" y2="30" stroke="#25213D" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="30" y1="51" x2="30" y2="47.5" stroke="#25213D" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="9" y1="30" x2="12.5" y2="30" stroke="#25213D" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
                {/* Both clock hands pointing straight up to 12:00 */}
                <line x1="30" y1="30" x2="30" y2="17" stroke="#25213D" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="30" y1="30" x2="30" y2="13" stroke="#D96B87" strokeWidth="1.7" strokeLinecap="round" />
                <circle cx="30" cy="30" r="2.6" fill="#F6D68B" stroke="#25213D" strokeWidth="1" />
              </svg>
            </div>

            <span className="mt-1 font-sans text-[10px] font-semibold tracking-[0.12em] text-[#25213D]/70">
              12:00 AM ♡
            </span>
          </motion.div>

          {/* Soft pastel bedroom floor / rug shadow anchoring bed & gift */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 bottom-1 z-0 h-7 rounded-full blur-md"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(200,184,244,0.48) 0%, rgba(244,184,204,0.34) 55%, transparent 80%)',
            }}
          />

          {/* Cozy Bed + Pillow + Kitty Resting -> Excitedly Coming Out */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Bed Headboard behind kitty */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-1/2 z-0 h-[112px] w-[166px] -translate-x-1/2 rounded-t-[30px] border-x border-t shadow-sm sm:h-[124px] sm:w-[184px]"
              style={{
                background: 'linear-gradient(180deg, #D9CAF8 0%, #C6B2F0 100%)',
                borderColor: 'rgba(255, 244, 240, 0.78)',
              }}
            >
              {/* Soft inner upholstered arch */}
              <div
                className="mx-2.5 mt-2.5 h-[80px] rounded-t-[22px] border sm:h-[90px]"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,244,240,0.42) 0%, rgba(244,184,204,0.22) 100%)',
                  borderColor: 'rgba(255, 244, 240, 0.6)',
                }}
              />
            </div>

            {/* Fluffy Cream Pillow tucked behind kitty */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[52px] left-1/2 z-0 h-[42px] w-[114px] -translate-x-1/2 -rotate-2 rounded-2xl border shadow-xs sm:bottom-[58px] sm:h-[46px] sm:w-[128px]"
              style={{
                background: 'linear-gradient(175deg, #FFF4F0 0%, #F7E2EB 100%)',
                borderColor: 'rgba(255, 255, 255, 0.9)',
              }}
            />

            {/* Kitty on Bed */}
            <div className="relative z-10 mb-2">
              <BecameUsKitty giftOpened={giftOpened} />
            </div>

            {/* Mattress & Bed Frame Base */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-10 -mt-2 h-[18px] w-[176px] rounded-t-xl rounded-b-lg border shadow-sm sm:h-[20px] sm:w-[194px]"
              style={{
                background: 'linear-gradient(180deg, #FFF4F0 0%, #E7D6FA 65%, #C8B8F4 100%)',
                borderColor: 'rgba(255, 244, 240, 0.85)',
              }}
            />
          </div>

          <div className="relative z-20 mb-1">
            <MemoryGiftBox
              isOpen={giftOpened}
              showTapHint={showTapHint}
              onOpen={handleOpenGift}
            />
          </div>
        </div>
      </motion.div>

      {/* Bottom Thumb-Zone Continue CTA */}
      <div className="relative z-20 flex min-h-[64px] w-full max-w-[420px] items-center justify-center">
        <AnimatePresence>
          {showContinueButton && (
            <motion.div
              key="became-us-continue"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0.15 : 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex w-full justify-center"
            >
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 -inset-y-1 rounded-full blur-xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(244,184,204,0.75) 0%, rgba(246,214,139,0.45) 60%, transparent 80%)',
                  }}
                  animate={{
                    opacity: [0.55, 0.95, 0.55],
                    scale: [0.96, 1.05, 0.96],
                  }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              <motion.button
                type="button"
                onClick={handleContinueClick}
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-8 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87]"
                style={{
                  background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                  boxShadow:
                    '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                }}
              >
                <span className="whitespace-nowrap">And then… we became us ♡</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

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
                duration: 1.15,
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
