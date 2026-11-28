import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';

interface CakeCelebrationKittyProps {
  celebrateBurst: boolean;
}

const KITTY_HEARTS = [
  { id: 'ckh1', x: -16, y: -22, delay: 0.1, duration: 3.0, size: 12, color: '#F4B8CC' },
  { id: 'ckh2', x: 18, y: -32, delay: 0.9, duration: 3.3, size: 11, color: '#F6D68B' },
  { id: 'ckh3', x: -4, y: -42, delay: 1.7, duration: 3.1, size: 13, color: '#D96B87' },
];

export function CakeCelebrationKitty({ celebrateBurst }: CakeCelebrationKittyProps) {
  const [imageError, setImageError] = useState(false);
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
          <motion.div
            key={heart.id}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 z-30 -translate-x-1/2"
            initial={{ opacity: 0, x: heart.x * 0.4, y: 0, scale: 0.5 }}
            animate={{
              opacity: [0, 0.9, 0.7, 0],
              x: heart.x,
              y: [0, heart.y * 0.65, heart.y],
              scale: [0.5, 1.1, 0.85],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              repeatDelay: 0.6,
              ease: 'easeOut',
            }}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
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
            : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <div className="relative h-[100px] w-[108px] sm:h-[114px] sm:w-[124px]">
          {!imageError ? (
            <div className="relative h-full w-full">
              <img
                src={KITTY_IMAGE_SRC}
                alt="Kitty celebrating Mishuu's birthday beside the cake"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-contain object-bottom select-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]"
                draggable={false}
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

              {/* Warm blush cheeks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full blur-[2.5px]"
                style={{
                  left: '41%',
                  top: '59%',
                  width: '13%',
                  height: '7%',
                  backgroundColor: '#D96B87',
                  opacity: celebrateBurst ? 0.72 : 0.45,
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full blur-[2.5px]"
                style={{
                  left: '70%',
                  top: '60%',
                  width: '13%',
                  height: '7%',
                  backgroundColor: '#D96B87',
                  opacity: celebrateBurst ? 0.72 : 0.45,
                }}
              />
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#FFF4F0]/15 text-xs text-[#FFF4F0]">
              Kitty
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
