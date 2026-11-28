import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  LITTLE_THINGS_CARDS,
  LITTLE_THINGS_FINAL_LINES,
} from '../data/littleThingsMemories';
import { HeartKeepsakeBox } from './HeartKeepsakeBox';
import { KeepsakeKitty, type KeepsakeKittyStage } from './KeepsakeKitty';

interface LittleThingsSceneProps {
  onContinue: () => void;
}

type KeepsakePhase = 'prompt' | 'cards' | 'final-note';

const FLOATING_HEARTS = [
  { id: 'lth1', x: '11%', y: '17%', size: 13, delay: 0.2, duration: 5.5, color: '#F4B8CC' },
  { id: 'lth2', x: '86%', y: '15%', size: 12, delay: 1.0, duration: 5.1, color: '#D96B87' },
  { id: 'lth3', x: '14%', y: '60%', size: 11, delay: 1.6, duration: 6.0, color: '#C8B8F4' },
  { id: 'lth4', x: '85%', y: '56%', size: 14, delay: 0.7, duration: 5.8, color: '#F4B8CC' },
  { id: 'lth5', x: '50%', y: '11%', size: 10, delay: 1.3, duration: 5.2, color: '#F6D68B' },
];

const GLOWING_SPARKLES = [
  { id: 'lts1', x: '22%', y: '30%', size: 4, delay: 0.3, duration: 4.8 },
  { id: 'lts2', x: '78%', y: '32%', size: 3.5, delay: 1.1, duration: 5.3 },
  { id: 'lts3', x: '32%', y: '68%', size: 3.5, delay: 0.8, duration: 5.0 },
  { id: 'lts4', x: '69%', y: '66%', size: 4, delay: 1.5, duration: 5.4 },
];

const TRANSITION_HEARTS = [
  { id: 'ltth1', left: '16%', top: '86%', dx: '10vw', dy: '-96vh', delay: 0.04, size: 17, color: '#D96B87' },
  { id: 'ltth2', left: '62%', top: '88%', dx: '-10vw', dy: '-100vh', delay: 0.14, size: 15, color: '#F4B8CC' },
  { id: 'ltth3', left: '38%', top: '90%', dx: '8vw', dy: '-104vh', delay: 0.08, size: 19, color: '#F6D68B' },
  { id: 'ltth4', left: '80%', top: '84%', dx: '-12vw', dy: '-96vh', delay: 0.18, size: 15, color: '#D96B87' },
];

export function LittleThingsScene({ onContinue }: LittleThingsSceneProps) {
  const [phase, setPhase] = useState<KeepsakePhase>('prompt');
  const [boxOpen, setBoxOpen] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [finalLineCount, setFinalLineCount] = useState(0);
  const [kittyStage, setKittyStage] = useState<KeepsakeKittyStage>('waiting');
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const pushTimer = (id: number) => {
    timersRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleTellMe = () => {
    if (boxOpen || isTransitioningOut) return;
    setBoxOpen(true);
    setKittyStage('opening-box');

    if (prefersReducedMotion) {
      setPhase('cards');
      setCardIndex(0);
      setKittyStage(LITTLE_THINGS_CARDS[0].kittyReaction);
      return;
    }

    pushTimer(
      window.setTimeout(() => {
        setPhase('cards');
        setCardIndex(0);
        setKittyStage(LITTLE_THINGS_CARDS[0].kittyReaction);
      }, 650),
    );
  };

  const handleAdvanceCard = () => {
    if (phase !== 'cards' || isTransitioningOut) return;

    const nextIndex = cardIndex + 1;
    if (nextIndex < LITTLE_THINGS_CARDS.length) {
      setCardIndex(nextIndex);
      setKittyStage(LITTLE_THINGS_CARDS[nextIndex].kittyReaction);
      return;
    }

    // Reveal the heartfelt final card & kitty hugs the keepsake box
    setPhase('final-note');
    setKittyStage('hugging-box');

    if (prefersReducedMotion) {
      setFinalLineCount(LITTLE_THINGS_FINAL_LINES.length);
      return;
    }

    const lineDelays = [260, 1250, 2350, 3550];
    lineDelays.forEach((ms, idx) => {
      pushTimer(
        window.setTimeout(() => {
          setFinalLineCount(idx + 1);
        }, ms),
      );
    });
  };

  const handleKeepSafeClick = () => {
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

  const currentCard = LITTLE_THINGS_CARDS[cardIndex];
  const isFinalLineReady =
    phase === 'final-note' && finalLineCount >= LITTLE_THINGS_FINAL_LINES.length && !isTransitioningOut;

  return (
    <main className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-5 pt-[max(1.1rem,env(safe-area-inset-top))] pb-[max(1.2rem,env(safe-area-inset-bottom))] select-none sm:px-6">
      {/* Dreamy Blush-Pink & Lavender Scrapbook Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(172deg, #FFF4F0 0%, #FAD9E6 46%, #E6D5FA 82%, #D7C2F6 100%)',
          }}
        />

        {/* Subtle warm scrapbook paper grain texture */}
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(217, 107, 135, 0.14) 0.75px, transparent 0.75px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Soft glowing center halo */}
        <motion.div
          className="absolute top-[44%] left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          animate={
            prefersReducedMotion
              ? { opacity: 0.58 }
              : { opacity: [0.48, 0.74, 0.48], scale: [0.96, 1.04, 0.96] }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(circle, rgba(246,214,139,0.5) 0%, rgba(244,184,204,0.4) 55%, transparent 80%)',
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
                ? { opacity: 0.45 }
                : { opacity: [0.22, 0.7, 0.22], y: [0, -10, 0], rotate: [-6, 6, -6] }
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

        {/* Glowing warm dust sparkles */}
        {GLOWING_SPARKLES.map((sp) => (
          <motion.span
            key={sp.id}
            className="absolute rounded-full"
            style={{
              left: sp.x,
              top: sp.y,
              width: sp.size,
              height: sp.size,
              backgroundColor: '#F6D68B',
              boxShadow: '0 0 8px rgba(246, 214, 139, 0.85)',
            }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.45 }
                : { opacity: [0.2, 0.78, 0.2], y: [0, -8, 0] }
            }
            transition={{
              duration: sp.duration,
              delay: sp.delay,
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
        {/* Top Scrapbook Header */}
        <div className="flex w-full flex-col items-center pt-0.5 text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#25213D]/65">
            IT WAS ALWAYS THE LITTLE THINGS
          </p>
        </div>

        {/* Interactive Prompt / Scrapbook Memory Cards / Final Heartfelt Note */}
        <div className="relative flex min-h-[228px] w-full flex-col items-center justify-center px-1 sm:min-h-[246px]">
          <AnimatePresence mode="wait">
            {phase === 'prompt' && (
              <motion.div
                key="keepsake-prompt"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center"
              >
                <h1
                  className="max-w-[300px] font-serif text-[1.55rem] leading-snug font-semibold text-[#25213D] sm:text-[1.72rem]"
                  style={{ textWrap: 'balance' }}
                >
                  “Do you know what made me fall for you?”
                </h1>

                <motion.button
                  type="button"
                  onClick={handleTellMe}
                  whileTap={{ scale: 0.96 }}
                  className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#FFF4F0]/80 px-7 py-3 font-sans text-[14.5px] font-semibold text-[#FFF4F0] shadow-md transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87]"
                  style={{
                    background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                    boxShadow:
                      '0 8px 22px -6px rgba(217, 107, 135, 0.5), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                  }}
                >
                  <span className="whitespace-nowrap">Tell me ♡</span>
                </motion.button>
              </motion.div>
            )}

            {phase === 'cards' && currentCard && (
              <motion.div
                key={`memory-card-${currentCard.id}`}
                initial={{ opacity: 0, y: 20, scale: 0.92, rotate: -1.5 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: cardIndex % 2 === 0 ? -1 : 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex w-full max-w-[322px] flex-col items-center"
              >
                {/* Tappable Scrapbook Memory Card */}
                <motion.button
                  type="button"
                  onClick={handleAdvanceCard}
                  whileTap={{ scale: 0.98 }}
                  aria-label={`Memory card ${currentCard.indexLabel} of 05. Tap for next memory`}
                  className="relative flex min-h-[158px] w-full cursor-pointer flex-col items-center justify-between rounded-2xl border border-[#FFF4F0] px-6 py-5 text-center shadow-[0_14px_30px_-10px_rgba(37,33,61,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87]"
                  style={{
                    background: 'linear-gradient(175deg, #FFF8F5 0%, #FFF1F5 100%)',
                    backgroundImage:
                      'repeating-linear-gradient(180deg, transparent, transparent 27px, rgba(217, 107, 135, 0.08) 28px)',
                  }}
                >
                  {/* Pastel washi tape corner accents */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-1 rounded-xs bg-[#F4B8CC]/70 shadow-2xs"
                  />

                  {/* Unboxed Scrapbook Number */}
                  <span className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#D96B87]/80">
                    {currentCard.indexLabel} / 05
                  </span>

                  {/* Memory Card Line */}
                  <p
                    className="my-2.5 font-serif text-[1.16rem] leading-snug font-semibold text-[#25213D] sm:text-[1.28rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    “{currentCard.text}”
                  </p>

                  {/* Gentle tap prompt */}
                  <span className="font-sans text-[11.5px] font-medium tracking-wide text-[#D96B87]">
                    {cardIndex < LITTLE_THINGS_CARDS.length - 1
                      ? 'Tap for the next little thing ♡'
                      : 'Tap to read the last note ♡'}
                  </span>
                </motion.button>
              </motion.div>
            )}

            {phase === 'final-note' && (
              <motion.div
                key="keepsake-final-note"
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex w-full max-w-[330px] flex-col items-center rounded-2xl border border-[#FFF4F0] px-5 py-5 text-center shadow-[0_14px_32px_-10px_rgba(37,33,61,0.18)]"
                style={{
                  background: 'linear-gradient(175deg, #FFF8F5 0%, #FCEBF2 100%)',
                }}
              >
                {/* Delicate top washi tape */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 rotate-1 rounded-xs bg-[#C8B8F4]/70"
                />

                <div className="flex flex-col items-center space-y-2 pt-1">
                  <motion.p
                    initial={false}
                    animate={{ opacity: finalLineCount >= 1 ? 1 : 0, y: finalLineCount >= 1 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-serif text-[1.15rem] font-semibold italic text-[#D96B87] sm:text-[1.24rem]"
                  >
                    {LITTLE_THINGS_FINAL_LINES[0]}
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: finalLineCount >= 2 ? 1 : 0, y: finalLineCount >= 2 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-sans text-[14.5px] font-semibold text-[#25213D]/90 sm:text-[15.5px]"
                  >
                    {LITTLE_THINGS_FINAL_LINES[1]}
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: finalLineCount >= 3 ? 1 : 0, y: finalLineCount >= 3 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/82 sm:text-[15px]"
                  >
                    {LITTLE_THINGS_FINAL_LINES[2]}
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{
                      opacity: finalLineCount >= 4 ? 1 : 0,
                      y: finalLineCount >= 4 ? 0 : 6,
                      scale: finalLineCount >= 4 ? 1 : 0.96,
                    }}
                    transition={{ duration: 0.7 }}
                    className="pt-0.5 font-serif text-[1.28rem] font-bold text-[#D96B87] sm:text-[1.38rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    {LITTLE_THINGS_FINAL_LINES[3]}
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Middle-Bottom Stage: Kitty Companion beside the Heart-Shaped Keepsake Box */}
        <div className="relative flex w-full max-w-[320px] items-end justify-center gap-3 pb-2 sm:gap-5">
          {/* Soft pastel surface shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 z-0 h-5 rounded-full blur-md"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(200,184,244,0.48) 0%, rgba(244,184,204,0.34) 60%, transparent 82%)',
            }}
          />

          <div className="relative z-10">
            <KeepsakeKitty stage={kittyStage} />
          </div>

          <div className="relative z-20 mb-2">
            <HeartKeepsakeBox isOpen={boxOpen} isHugged={phase === 'final-note'} />
          </div>
        </div>
      </motion.div>

      {/* Bottom Thumb-Zone Ending CTA */}
      <div className="relative z-20 flex min-h-[62px] w-full max-w-[420px] items-center justify-center">
        <AnimatePresence>
          {isFinalLineReady && (
            <motion.div
              key="little-things-continue"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0.15 : 0.55,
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
                onClick={handleKeepSafeClick}
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-8 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87]"
                style={{
                  background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                  boxShadow:
                    '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                }}
              >
                <span className="whitespace-nowrap">Keep these memories safe ♡</span>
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
