import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import femaleKittyImg from '../../images (2).jpg';
import type { KittyMood } from './ClassroomKitty';
import { SmoothImage } from './SmoothImage';

interface FemaleKittyProps {
  mood: KittyMood;
}

export function FemaleKitty({ mood }: FemaleKittyProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => {
        setIsBlinking(false);
      }, 150);
    }, 4300);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion]);

  const isShy = mood === 'shy';
  const isSurprised = mood === 'surprised';

  return (
    <div className="relative flex flex-col items-center justify-end">
      {/* Gentle unboxed label above female kitty */}
      <motion.span
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.25 }}
        className="mb-1.5 font-serif text-[14px] font-semibold italic tracking-wide text-[#B84B69]"
      >
        That&apos;s you ♡
      </motion.span>

      {/* Cute little heart pop when diary opens */}
      {isSurprised && !prefersReducedMotion && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.5 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: [8, -12, -16, -22],
            scale: [0.6, 1.12, 1, 0.85],
          }}
          transition={{ duration: 1.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute top-2 left-2 z-30"
          aria-hidden="true"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#D96B87">
            <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
          </svg>
        </motion.div>
      )}

      <motion.div
        className="relative"
        initial={false}
        animate={
          prefersReducedMotion
            ? { y: 0, rotate: 0, scale: 1 }
            : isSurprised
              ? {
                  y: [0, -9, 0],
                  scale: [1, 1.06, 1.02],
                  rotate: [0, -2.5, 1.5, 0],
                }
              : isShy
                ? {
                    y: [0, 3, 2],
                    rotate: [2.5, 4.5, 2.5],
                    scale: 0.99,
                  }
                : {
                    y: [0, -3, 0],
                    rotate: [1.5, -2.2, 1.5],
                  }
        }
        transition={
          isSurprised
            ? { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
            : isShy
              ? { duration: 3.6, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }
              : { duration: 5.4, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }
        }
      >
        <div className="relative h-[112px] w-[112px] sm:h-[124px] sm:w-[124px]">
          <div className="relative h-full w-full">
            <div
              className="h-full w-full overflow-hidden rounded-full border-2 shadow-md"
              style={{
                borderColor: 'rgba(244, 184, 204, 0.8)',
                boxShadow: '0 10px 22px -8px rgba(37, 33, 61, 0.22)',
              }}
            >
              <SmoothImage
                src={femaleKittyImg}
                alt="Cute kitty with pink bows sitting at her tuition desk"
                className="h-full w-full scale-[1.12] object-cover object-center select-none"
                placeholderClassName="rounded-full bg-[#F4B8CC]/25"
                fallback={
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#F4B8CC]/30 text-xs text-[#25213D]">
                    Mishuu
                  </div>
                }
              />
            </div>

              {/* Subtle soft blinks aligned over her eyes */}
              {!prefersReducedMotion && (
                <>
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full"
                    style={{
                      left: '30%',
                      top: '34%',
                      width: '10.5%',
                      height: '10%',
                      background: 'linear-gradient(180deg, #5F5347 0%, #3E352D 100%)',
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
                      left: '49%',
                      top: '38%',
                      width: '10.5%',
                      height: '10%',
                      background: 'linear-gradient(180deg, #5F5347 0%, #3E352D 100%)',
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

              {/* Shy & surprised rosy blush cheeks */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '25%',
                  top: '44%',
                  width: '14%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.78) 0%, transparent 72%)',
                }}
                initial={false}
                animate={{
                  opacity: isSurprised ? 0.78 : isShy ? 0.58 : 0.16,
                }}
                transition={{ duration: 0.5 }}
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '50%',
                  top: '48%',
                  width: '14%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.78) 0%, transparent 72%)',
                }}
                initial={false}
                animate={{
                  opacity: isSurprised ? 0.78 : isShy ? 0.58 : 0.16,
                }}
                transition={{ duration: 0.5 }}
              />

              {/* Tiny blush pink notebook in front of her */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-1/2 z-20 -translate-x-1/2 rotate-3"
              >
                <div
                  className="flex h-6 w-8 flex-col justify-center rounded-[4px] border px-1.5 shadow-sm"
                  style={{
                    background: 'linear-gradient(145deg, #F4B8CC 0%, #E79AB5 100%)',
                    borderColor: 'rgba(37,33,61,0.16)',
                  }}
                >
                  <div className="h-[2px] w-4 rounded-full bg-[#FFF4F0]/85" />
                  <div className="mt-1 h-[2px] w-2.5 rounded-full bg-[#FFF4F0]/65" />
                </div>
              </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
