import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';
import type { KeepsakeCardReaction } from '../data/littleThingsMemories';

export type KeepsakeKittyStage =
  | 'waiting'
  | 'opening-box'
  | KeepsakeCardReaction
  | 'hugging-box';

interface KeepsakeKittyProps {
  stage: KeepsakeKittyStage;
}

export function KeepsakeKitty({ stage }: KeepsakeKittyProps) {
  const [imageError, setImageError] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 145);
    }, 3900);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion]);

  const isHugging = stage === 'hugging-box';
  const isWarmBlush =
    stage === 'warm-blush' ||
    stage === 'heart-eyes' ||
    stage === 'hugging-box' ||
    stage === 'shy-peek';

  const getBodyAnimation = () => {
    if (prefersReducedMotion) {
      return {
        x: isHugging ? 14 : 0,
        y: 0,
        rotate: isHugging ? 4 : 0,
        scale: isHugging ? 1.04 : 1,
      };
    }

    switch (stage) {
      case 'waiting':
        return {
          x: 0,
          y: [0, -3, 0],
          rotate: [-1.4, 1.2, -1.4],
          scale: 1,
        };
      case 'opening-box':
        return {
          x: [0, 8, 6],
          y: [0, -6, 0],
          rotate: [0, 5, 3],
          scale: [1, 1.04, 1.02],
        };
      case 'shy-peek':
        return {
          x: 0,
          y: [0, 2, 0],
          rotate: [-3.5, -1.5, -3.5],
          scale: 1,
        };
      case 'warm-blush':
        return {
          x: 0,
          y: [0, -4, 0],
          rotate: [-2, 2, -2],
          scale: [1, 1.04, 1.01],
        };
      case 'ear-tilt':
        return {
          x: 0,
          y: [0, -5, 0],
          rotate: [2, 5.5, 2],
          scale: [1, 1.03, 1],
        };
      case 'happy-glow':
        return {
          x: 0,
          y: [0, -8, 0, -4, 0],
          rotate: [-2, 3, -1, 0],
          scale: [1, 1.06, 1.02],
        };
      case 'heart-eyes':
        return {
          x: 2,
          y: [0, -5, 0],
          rotate: [-1.5, 2.5, -1.5],
          scale: 1.03,
        };
      case 'hugging-box':
        return {
          x: 16,
          y: [0, -4, 0],
          rotate: [4, 7, 4],
          scale: 1.05,
        };
    }
  };

  const getBodyTransition = () => {
    if (prefersReducedMotion) return { duration: 0.3 };
    if (stage === 'opening-box' || stage === 'happy-glow') {
      return { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const };
    }
    if (stage === 'hugging-box') {
      return {
        x: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const },
        y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
        rotate: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
      };
    }
    return { duration: 3.8, repeat: Infinity, ease: 'easeInOut' as const };
  };

  return (
    <div className="relative flex items-end justify-center">
      {/* Small glowing heart appearing above kitty's head when hugging the keepsake box */}
      <AnimatePresence>
        {isHugging && (
          <motion.div
            key="head-heart"
            aria-hidden="true"
            initial={{ opacity: 0, y: 10, x: 14, scale: 0.4 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1, y: -10, x: 14, scale: 1 }
                : {
                    opacity: 1,
                    y: [-10, -16, -10],
                    x: 14,
                    scale: [0.95, 1.15, 0.98],
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.35 }
                : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
            }
            className="pointer-events-none absolute -top-5 left-1/2 z-30 -translate-x-1/2"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="#D96B87"
              className="drop-shadow-[0_4px_12px_rgba(217,107,135,0.55)]"
            >
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Kitty body */}
      <motion.div
        className="relative"
        initial={false}
        animate={getBodyAnimation()}
        transition={getBodyTransition()}
      >
        <div className="relative h-[112px] w-[122px] sm:h-[124px] sm:w-[134px]">
          {!imageError ? (
            <div className="relative h-full w-full">
              <img
                src={KITTY_IMAGE_SRC}
                alt="Kitty sitting beside the heart-shaped keepsake box"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-contain object-bottom select-none drop-shadow-[0_10px_18px_rgba(37,33,61,0.16)]"
                draggable={false}
              />

              {/* Soft natural blinking */}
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

              {/* Warm blushing cheeks */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full blur-[3px]"
                style={{
                  left: '41%',
                  top: '59%',
                  width: '13%',
                  height: '7%',
                  backgroundColor: '#D96B87',
                }}
                initial={false}
                animate={{
                  opacity: isHugging ? 0.78 : isWarmBlush ? 0.56 : 0.28,
                  scale: isHugging ? 1.2 : 1,
                }}
                transition={{ duration: 0.45 }}
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full blur-[3px]"
                style={{
                  left: '70%',
                  top: '60%',
                  width: '13%',
                  height: '7%',
                  backgroundColor: '#D96B87',
                }}
                initial={false}
                animate={{
                  opacity: isHugging ? 0.78 : isWarmBlush ? 0.56 : 0.28,
                  scale: isHugging ? 1.2 : 1,
                }}
                transition={{ duration: 0.45 }}
              />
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
