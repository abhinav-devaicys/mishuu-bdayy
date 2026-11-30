import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';
import { SmoothImage } from './SmoothImage';

export type KittyMood = 'curious' | 'shy' | 'surprised';

interface ClassroomKittyProps {
  mood: KittyMood;
}

export function ClassroomKitty({ mood }: ClassroomKittyProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [earTwitch, setEarTwitch] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Natural intermittent blinking
  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => {
        setIsBlinking(false);
      }, 150);
    }, 3900);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion]);

  // Subtle playful ear perk / wiggle
  useEffect(() => {
    if (prefersReducedMotion) return;

    let resetTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setEarTwitch(true);
      resetTimeout = window.setTimeout(() => {
        setEarTwitch(false);
      }, 420);
    }, 4600);

    return () => {
      window.clearInterval(interval);
      if (resetTimeout !== null) window.clearTimeout(resetTimeout);
    };
  }, [prefersReducedMotion]);

  const isShy = mood === 'shy';
  const isSurprised = mood === 'surprised';

  return (
    <div className="relative flex flex-col items-center justify-end">
      {/* Gentle unboxed label above kitty */}
      <motion.span
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.15 }}
        className="mb-1 font-serif text-[14px] font-semibold italic tracking-wide text-[#25213D]/85"
      >
        That&apos;s me
      </motion.span>

      {/* Cute surprise sparkle / exclamation puff when notebook opens */}
      {isSurprised && !prefersReducedMotion && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.5 }}
          animate={{ opacity: [0, 1, 1, 0], y: [8, -12, -16, -22], scale: [0.6, 1.12, 1, 0.85] }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute top-2 right-3 z-30 flex items-center gap-1"
          aria-hidden="true"
        >
          <span className="font-serif text-xl font-bold text-[#D96B87]">!</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#F6D68B">
            <path d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z" />
          </svg>
        </motion.div>
      )}

      {/* Mood & looking-around / shy / surprised motion */}
      <motion.div
        className="relative"
        initial={false}
        animate={
          prefersReducedMotion
            ? { y: 0, rotate: 0, scale: 1 }
            : isSurprised
              ? {
                  y: [0, -11, 0],
                  scale: [1, 1.07, 1.02],
                  rotate: [0, 2.5, -1.5, 0],
                }
              : isShy
                ? {
                    y: [0, 4, 3],
                    rotate: [-3.5, -5.5, -3.5],
                    scale: 0.985,
                  }
                : {
                    // Curious looking around the classroom
                    x: [0, -4, 5, -2, 0],
                    y: [0, -2, 0, -3, 0],
                    rotate: [-1.5, -3.2, 3.0, -1.0, -1.5],
                  }
        }
        transition={
          isSurprised
            ? { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
            : isShy
              ? { duration: 3.4, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }
              : { duration: 6.2, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }
        }
      >
        {/* Subtle ear-movement micro-bounce */}
        <motion.div
          className="relative h-[116px] w-[126px] origin-bottom sm:h-[128px] sm:w-[140px]"
          animate={
            earTwitch && !prefersReducedMotion
              ? { scaleY: [1, 1.045, 0.985, 1], skewX: [0, 1.8, -1.2, 0] }
              : { scaleY: 1, skewX: 0 }
          }
          transition={{ duration: 0.38, ease: 'easeInOut' }}
        >
          <div className="relative h-full w-full">
            <SmoothImage
              src={KITTY_IMAGE_SRC}
              alt="Kitty sitting at a classroom desk holding a notebook"
              className="h-full w-full object-contain object-bottom select-none"
              placeholderClassName="rounded-2xl bg-[#F4B8CC]/18"
              fallback={
                <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#FFF4F0]/80 text-xs text-[#25213D]">
                  Kitty
                </div>
              }
            />

              {/* Natural soft eye blinks aligned over kitty's eyes */}
              {!prefersReducedMotion && (
                <>
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full"
                    style={{
                      left: '39.5%',
                      top: '48.5%',
                      width: '12.5%',
                      height: '11%',
                      background: 'linear-gradient(180deg, #6E6566 0%, #4E4548 100%)',
                      transformOrigin: 'center top',
                    }}
                    animate={{
                      scaleY: isBlinking ? 1 : 0,
                      opacity: isBlinking ? 0.92 : 0,
                    }}
                    transition={{ duration: 0.08 }}
                  />
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full"
                    style={{
                      left: '64.5%',
                      top: '50%',
                      width: '13%',
                      height: '11.5%',
                      background: 'linear-gradient(180deg, #6E6566 0%, #4E4548 100%)',
                      transformOrigin: 'center top',
                    }}
                    animate={{
                      scaleY: isBlinking ? 1 : 0,
                      opacity: isBlinking ? 0.92 : 0,
                    }}
                    transition={{ duration: 0.08 }}
                  />
                </>
              )}

              {/* Shy & surprised rosy blush cheeks (radial gradient, zero blur filter) */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '40%',
                  top: '58%',
                  width: '15%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.75) 0%, transparent 72%)',
                }}
                initial={false}
                animate={{
                  opacity: isSurprised ? 0.85 : isShy ? 0.65 : 0.25,
                  scale: isSurprised ? 1.18 : 1,
                }}
                transition={{ duration: 0.45 }}
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '69%',
                  top: '59%',
                  width: '15%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.75) 0%, transparent 72%)',
                }}
                initial={false}
                animate={{
                  opacity: isSurprised ? 0.85 : isShy ? 0.65 : 0.25,
                  scale: isSurprised ? 1.18 : 1,
                }}
                transition={{ duration: 0.45 }}
              />

              {/* Small notebook tucked gently in front of kitty's paws */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[2%] left-[47%] z-20 -translate-x-1/2 -rotate-3"
              >
                <div
                  className="flex h-7 w-9 flex-col justify-center rounded-[4px] border px-1.5 shadow-sm"
                  style={{
                    background: 'linear-gradient(145deg, #C8B8F4 0%, #B39EEB 100%)',
                    borderColor: 'rgba(37,33,61,0.18)',
                  }}
                >
                  <div className="h-[2px] w-4 rounded-full bg-[#FFF4F0]/85" />
                  <div className="mt-1 h-[2px] w-3 rounded-full bg-[#FFF4F0]/60" />
                </div>
              </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
