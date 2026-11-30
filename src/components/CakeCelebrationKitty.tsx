import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';
import { SmoothImage } from './SmoothImage';

interface CakeCelebrationKittyProps {
  celebrateBurst: boolean;
}

const KITTY_HEARTS = [
  { id: 'ckh1', left: '26%', delay: '0.1s', duration: '3.0s', size: 12, color: '#F4B8CC' },
  { id: 'ckh2', left: '66%', delay: '0.9s', duration: '3.3s', size: 11, color: '#F6D68B' },
  { id: 'ckh3', left: '46%', delay: '1.7s', duration: '3.1s', size: 13, color: '#D96B87' },
];

export function CakeCelebrationKitty({ celebrateBurst }: CakeCelebrationKittyProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 145);
    }, 3800);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative flex items-end justify-center">
      {/* Tiny floating hearts around celebrating kitty */}
      {!prefersReducedMotion &&
        KITTY_HEARTS.map((heart) => (
          <div
            key={heart.id}
            aria-hidden="true"
            className="anim-gpu-heart pointer-events-none absolute -top-5 z-30"
            style={{
              left: heart.left,
              animationDuration: heart.duration,
              animationDelay: heart.delay,
            }}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </div>
        ))}

      {/* Celebrating kitty with cute little bounce */}
      <motion.div
        className="relative"
        animate={
          prefersReducedMotion
            ? { y: 0, scale: 1 }
            : celebrateBurst
              ? {
                  y: [0, -10, 0, -6, 0],
                  rotate: [-2, 4, -3, 2, 0],
                  scale: [1, 1.07, 1.02],
                }
              : {
                  y: [0, -5, 0],
                  rotate: [-1.8, 1.8, -1.8],
                }
        }
        transition={
          celebrateBurst
            ? { duration: 1.0, ease: [0.16, 1, 0.3, 1] }
            : { duration: 2.8, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }
        }
      >
        <div className="relative h-[100px] w-[108px] sm:h-[114px] sm:w-[124px]">
          <div className="relative h-full w-full">
            <SmoothImage
              src={KITTY_IMAGE_SRC}
              alt="Kitty celebrating Mishuu's birthday beside the cake"
              wrapperClassName="h-full w-full rounded-2xl"
              className="h-full w-full object-contain object-bottom select-none"
              fallback={
                <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#FFF4F0]/15 text-xs text-[#FFF4F0]">
                  Kitty
                </div>
              }
            />

              {/* Natural blinking */}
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

              {/* Warm blush cheeks (radial gradient, zero blur filter) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '40%',
                  top: '58%',
                  width: '15%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.75) 0%, transparent 72%)',
                  opacity: celebrateBurst ? 0.9 : 0.6,
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '69%',
                  top: '59%',
                  width: '15%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.75) 0%, transparent 72%)',
                  opacity: celebrateBurst ? 0.9 : 0.6,
                }}
              />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
