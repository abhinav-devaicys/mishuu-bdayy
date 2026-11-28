import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';

export type LettersKittyMood =
  | 'waiting'
  | 'reading-letter'
  | 'bringing-final'
  | 'celebrate-ready';

interface LettersDeskKittyProps {
  mood: LettersKittyMood;
}

export function LettersDeskKitty({ mood }: LettersDeskKittyProps) {
  const [imageError, setImageError] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 145);
    }, 3950);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion]);

  const isWarm =
    mood === 'reading-letter' || mood === 'bringing-final' || mood === 'celebrate-ready';

  return (
    <div className="relative flex items-end justify-center">
      {/* Tiny floating heart when bringing final envelope or celebrating */}
      <AnimatePresence>
        {(mood === 'bringing-final' || mood === 'celebrate-ready') && !prefersReducedMotion && (
          <motion.div
            key={`lk-heart-${mood}`}
            aria-hidden="true"
            initial={{ opacity: 0, y: 6, scale: 0.4 }}
            animate={{ opacity: [0, 1, 0.85, 0], y: [6, -14, -24], scale: [0.5, 1.15, 0.9] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.5, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-2 right-1 z-30"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#D96B87">
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="relative"
        animate={
          prefersReducedMotion
            ? { y: 0, rotate: 0, scale: isWarm ? 1.03 : 1 }
            : mood === 'bringing-final'
              ? { y: [0, -6, 0], rotate: [-2, 4, 1], scale: [1, 1.06, 1.02] }
              : mood === 'celebrate-ready'
                ? { y: [0, -5, 0], rotate: [-2.5, 2.5, -2.5], scale: 1.03 }
                : mood === 'reading-letter'
                  ? { y: [0, -3, 0], rotate: [1, 3, 1], scale: 1.02 }
                  : { y: [0, -2.5, 0], rotate: [-1.5, 1.2, -1.5], scale: 1 }
        }
        transition={
          mood === 'bringing-final'
            ? { duration: 0.85, ease: [0.16, 1, 0.3, 1] }
            : { duration: 4.0, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <div className="relative h-[96px] w-[104px] sm:h-[108px] sm:w-[116px]">
          {!imageError ? (
            <div className="relative h-full w-full">
              <img
                src={KITTY_IMAGE_SRC}
                alt="Kitty sitting beside the letter desk holding an envelope"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-contain object-bottom select-none drop-shadow-[0_8px_16px_rgba(37,33,61,0.16)]"
                draggable={false}
              />

              {/* Subtle blinking */}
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
                      opacity: isBlinking ? 0.9 : 0,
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
                      opacity: isBlinking ? 0.9 : 0,
                    }}
                    transition={{ duration: 0.08 }}
                  />
                </>
              )}

              {/* Warm blush cheeks */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full blur-[2.5px]"
                style={{
                  left: '41%',
                  top: '59%',
                  width: '13%',
                  height: '7%',
                  backgroundColor: '#D96B87',
                }}
                animate={{ opacity: isWarm ? 0.72 : 0.3 }}
                transition={{ duration: 0.45 }}
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full blur-[2.5px]"
                style={{
                  left: '70%',
                  top: '60%',
                  width: '13%',
                  height: '7%',
                  backgroundColor: '#D96B87',
                }}
                animate={{ opacity: isWarm ? 0.72 : 0.3 }}
                transition={{ duration: 0.45 }}
              />

              {/* Small sealed envelope held by kitty */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute right-[8%] bottom-[8%] z-20 rotate-6"
                animate={
                  mood === 'bringing-final' && !prefersReducedMotion
                    ? { scale: [1, 1.2, 1.08], y: [0, -4, -2] }
                    : { scale: 1, y: 0 }
                }
                transition={{ duration: 0.6 }}
              >
                <svg width="26" height="20" viewBox="0 0 28 22" className="drop-shadow-xs">
                  <rect
                    x="1"
                    y="2"
                    width="26"
                    height="18"
                    rx="3"
                    fill="#FFF4F0"
                    stroke="#D96B87"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M2 3L14 12.5L26 3"
                    fill="none"
                    stroke="#D96B87"
                    strokeOpacity="0.55"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <circle cx="14" cy="11.5" r="2.6" fill="#D96B87" />
                </svg>
              </motion.div>
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#FFF4F0]/80 text-xs text-[#25213D]">
              Kitty
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
