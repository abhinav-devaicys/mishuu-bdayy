import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';
import { SmoothImage } from './SmoothImage';

export type FinalKittyPose =
  | 'walking'
  | 'offering'
  | 'hugging'
  | 'blowing-kiss'
  | 'waving'
  | 'celebrating';

interface FinalForeverKittyProps {
  pose: FinalKittyPose;
  showEnvelope?: boolean;
  compact?: boolean;
}

const CELEBRATE_HEARTS = [
  { id: 'fkh1', x: -18, y: -22, delay: 0.05, size: 12, color: '#F4B8CC' },
  { id: 'fkh2', x: 20, y: -30, delay: 0.6, size: 11, color: '#F6D68B' },
  { id: 'fkh3', x: 0, y: -40, delay: 1.1, size: 13, color: '#D96B87' },
];

export function FinalForeverKitty({
  pose,
  showEnvelope = true,
  compact = false,
}: FinalForeverKittyProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const eyesClosed = pose === 'hugging' || pose === 'blowing-kiss';
  const intenseBlush =
    pose === 'hugging' || pose === 'blowing-kiss' || pose === 'waving' || pose === 'celebrating';

  useEffect(() => {
    if (prefersReducedMotion || eyesClosed) return;

    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 145);
    }, 3900);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion, eyesClosed]);

  const sizeClass = compact
    ? 'h-[112px] w-[120px] sm:h-[126px] sm:w-[136px]'
    : 'h-[138px] w-[148px] sm:h-[154px] sm:w-[166px]';

  return (
    <div className="relative flex items-end justify-center">
      {/* Floating heart above Kitty's head during hug/kiss/wave */}
      <AnimatePresence>
        {(pose === 'hugging' || pose === 'blowing-kiss' || pose === 'waving') && (
          <motion.div
            key="head-heart"
            aria-hidden="true"
            initial={{ opacity: 0, y: 8, scale: 0.4 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1, y: -6, scale: 1 }
                : { opacity: [0, 1, 1], y: [8, -10, -14], scale: [0.5, 1.15, 1] }
            }
            exit={{ opacity: 0, y: -22, scale: 0.7 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute -top-5 left-1/2 z-30 -translate-x-1/2"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#F4B8CC">
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tiny blown kiss heart drifting toward the viewer */}
      <AnimatePresence>
        {pose === 'blowing-kiss' && !prefersReducedMotion && (
          <motion.div
            key="blown-kiss-heart"
            aria-hidden="true"
            initial={{ opacity: 0, x: 4, y: 12, scale: 0.35 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: [4, 24, 42, 54],
              y: [12, -4, -22, -36],
              scale: [0.4, 1.05, 1.35, 0.9],
              rotate: [0, 12, -8, 10],
            }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute top-[44%] left-[56%] z-40"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#D96B87">
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Joyful hearts rising on celebrating finale screen */}
      {pose === 'celebrating' &&
        !prefersReducedMotion &&
        CELEBRATE_HEARTS.map((h) => (
          <motion.div
            key={h.id}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 z-30 -translate-x-1/2"
            initial={{ opacity: 0, x: h.x * 0.4, y: 2, scale: 0.4 }}
            animate={{
              opacity: [0, 0.92, 0.75, 0],
              x: h.x,
              y: [2, h.y * 0.65, h.y],
              scale: [0.45, 1.1, 0.85],
            }}
            transition={{
              duration: 2.8,
              delay: h.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              repeatDelay: 0.6,
              ease: 'easeOut',
            }}
          >
            <svg width={h.size} height={h.size} viewBox="0 0 24 24" fill={h.color}>
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        ))}

      {/* Main Kitty Body Motion */}
      <motion.div
        className="relative"
        initial={pose === 'walking' ? { x: -46, opacity: 0.2 } : false}
        animate={
          prefersReducedMotion
            ? { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }
            : pose === 'walking'
              ? {
                  x: 0,
                  opacity: 1,
                  y: [0, -5, 0, -4, 0],
                  rotate: [-3, 3, -2, 2, 0],
                }
              : pose === 'hugging'
                ? {
                    x: 0,
                    opacity: 1,
                    y: [0, -3, 0],
                    rotate: [-2.5, 2.5, -1.5],
                    scale: [1, 1.04, 1.02],
                  }
                : pose === 'blowing-kiss'
                  ? {
                      x: 0,
                      opacity: 1,
                      y: [0, -4, 0],
                      rotate: [0, 4, 1],
                      scale: [1.02, 1.05, 1.02],
                    }
                  : pose === 'waving' || pose === 'celebrating'
                    ? {
                        x: 0,
                        opacity: 1,
                        y: [0, -6, 0],
                        rotate: [-2, 2.5, -2],
                        scale: 1.02,
                      }
                    : {
                        x: 0,
                        opacity: 1,
                        y: [0, -3, 0],
                        rotate: [-1, 1, -1],
                      }
        }
        transition={
          pose === 'walking'
            ? { duration: 1.25, ease: [0.22, 1, 0.36, 1] }
            : pose === 'celebrating' || pose === 'waving'
              ? { duration: 2.6, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }
              : { duration: 1.1, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <div className={`relative ${sizeClass}`}>
          <div className="relative h-full w-full">
            <SmoothImage
              src={KITTY_IMAGE_SRC}
              alt="Kitty holding a special birthday letter for Mishuu"
              wrapperClassName="h-full w-full rounded-2xl"
              className="h-full w-full object-contain object-bottom select-none"
              fallback={
                <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#FFF4F0]/15 text-xs text-[#FFF4F0]">
                  Kitty
                </div>
              }
            />

              {/* Eye Blinking / Happy Closed Eyes */}
              {!prefersReducedMotion && !eyesClosed && (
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

              {/* Closed Happy Eyes during hug & kiss */}
              {eyesClosed && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute flex items-center justify-center rounded-full"
                    style={{
                      left: '39.2%',
                      top: '48.2%',
                      width: '13.5%',
                      height: '12%',
                      background: 'linear-gradient(180deg, #9A8D8E 0%, #7C7072 100%)',
                    }}
                  >
                    <svg viewBox="0 0 24 14" className="h-full w-full px-0.5">
                      <path
                        d="M3 5 C7 11, 17 11, 21 5"
                        fill="none"
                        stroke="#25213D"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute flex items-center justify-center rounded-full"
                    style={{
                      left: '64.2%',
                      top: '49.6%',
                      width: '14%',
                      height: '12.5%',
                      background: 'linear-gradient(180deg, #9A8D8E 0%, #7C7072 100%)',
                    }}
                  >
                    <svg viewBox="0 0 24 14" className="h-full w-full px-0.5">
                      <path
                        d="M3 5 C7 11, 17 11, 21 5"
                        fill="none"
                        stroke="#25213D"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </>
              )}

              {/* Warm Blush Cheeks (radial gradient, zero blur filter) */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '40%',
                  top: '58%',
                  width: '15%',
                  height: '9.5%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.78) 0%, transparent 72%)',
                }}
                animate={{ opacity: intenseBlush ? 0.95 : 0.55 }}
                transition={{ duration: 0.4 }}
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '69%',
                  top: '59%',
                  width: '15%',
                  height: '9.5%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.78) 0%, transparent 72%)',
                }}
                animate={{ opacity: intenseBlush ? 0.95 : 0.55 }}
                transition={{ duration: 0.4 }}
              />

              {/* Sealed Envelope Held / Hugged by Kitty */}
              {showEnvelope && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[10%] bottom-[8%] z-20"
                  animate={
                    pose === 'hugging'
                      ? { x: -10, y: -8, rotate: -10, scale: 1.12 }
                      : pose === 'offering'
                        ? { x: 4, y: -3, rotate: 6, scale: 1.08 }
                        : { x: 0, y: 0, rotate: 4, scale: 1 }
                  }
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <svg width="34" height="26" viewBox="0 0 36 28">
                    <rect
                      x="1.5"
                      y="2.5"
                      width="33"
                      height="23"
                      rx="3.5"
                      fill="#FFF4F0"
                      stroke="#F6D68B"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M3 4L18 15.5L33 4"
                      fill="none"
                      stroke="#D96B87"
                      strokeOpacity="0.65"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M18 12.2C17.4 11.4 16.4 11 15.5 11.3C14.4 11.6 13.8 12.7 14.2 13.8C14.7 15.1 18 17.5 18 17.5C18 17.5 21.3 15.1 21.8 13.8C22.2 12.7 21.6 11.6 20.5 11.3C19.6 11 18.6 11.4 18 12.2Z"
                      fill="#D96B87"
                    />
                  </svg>
                </motion.div>
              )}

              {/* Cute Waving Paw during Waving & Celebrating poses */}
              {(pose === 'waving' || pose === 'celebrating') && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[54%] -right-[6%] z-25 origin-bottom-left"
                  animate={
                    prefersReducedMotion
                      ? { rotate: 12 }
                      : { rotate: [0, 26, -8, 24, -6, 0] }
                  }
                  transition={{
                    duration: 1.5,
                    repeat: prefersReducedMotion ? 0 : Infinity,
                    repeatDelay: 0.3,
                    ease: 'easeInOut',
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 32 32">
                    <path
                      d="M8 26 C6 19, 10 10, 17 8 C22 7, 25 11, 24 16 C23 21, 18 27, 11 28 Z"
                      fill="#D9CFCB"
                      stroke="#8D7F7D"
                      strokeWidth="1.2"
                    />
                    <ellipse cx="16.5" cy="14" rx="3" ry="2.4" fill="#F4B8CC" fillOpacity="0.8" />
                    <circle cx="13.5" cy="10.5" r="1.3" fill="#F4B8CC" fillOpacity="0.8" />
                    <circle cx="17.2" cy="9.6" r="1.3" fill="#F4B8CC" fillOpacity="0.8" />
                    <circle cx="20.4" cy="11.2" r="1.2" fill="#F4B8CC" fillOpacity="0.8" />
                  </svg>
                </motion.div>
              )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
