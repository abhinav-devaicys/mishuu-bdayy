import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';

interface BecameUsKittyProps {
  giftOpened: boolean;
}

const CELEBRATION_HEARTS = [
  { id: 'ch1', x: -74, y: -54, delay: 0.1, duration: 3.6, size: 14, color: '#D96B87' },
  { id: 'ch2', x: 76, y: -48, delay: 0.45, duration: 4.0, size: 13, color: '#F4B8CC' },
  { id: 'ch3', x: -64, y: 18, delay: 0.8, duration: 3.8, size: 11, color: '#F6D68B' },
  { id: 'ch4', x: 68, y: 12, delay: 0.3, duration: 4.2, size: 15, color: '#D96B87' },
  { id: 'ch5', x: 6, y: -86, delay: 0.65, duration: 3.9, size: 12, color: '#C8B8F4' },
];

export function BecameUsKitty({ giftOpened }: BecameUsKittyProps) {
  const [imageError, setImageError] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 145);
    }, 4100);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative flex items-end justify-center">
      {/* Celebratory floating tiny hearts when gift opens */}
      {giftOpened &&
        CELEBRATION_HEARTS.map((heart) => (
          <motion.div
            key={heart.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-30"
            initial={{ opacity: 0, x: heart.x * 0.4, y: 0, scale: 0.5 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.75, x: heart.x, y: heart.y, scale: 1 }
                : {
                    opacity: [0, 0.92, 0.75, 0],
                    x: heart.x,
                    y: [0, heart.y - 12, heart.y - 24],
                    scale: [0.5, 1.15, 0.85],
                    rotate: [-8, 10, -6],
                  }
            }
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              repeatDelay: 0.6,
              ease: 'easeOut',
            }}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        ))}

      {/* Kitty body motion: gentle cozy sway -> joyful hug & celebratory bounce */}
      <motion.div
        className="relative"
        initial={false}
        animate={
          prefersReducedMotion
            ? { scale: giftOpened ? 1.04 : 1 }
            : giftOpened
              ? {
                  y: [0, -10, 0, -4, 0],
                  scale: [1, 1.08, 1.03],
                  rotate: [0, -3.5, 2.5, 0],
                }
              : {
                  y: [0, -3.5, 0],
                  rotate: [-1.2, 1.2, -1.2],
                }
        }
        transition={
          giftOpened
            ? { duration: 1.4, ease: [0.16, 1, 0.3, 1] }
            : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <div className="relative h-[126px] w-[136px] sm:h-[140px] sm:w-[152px]">
          {!imageError ? (
            <div className="relative h-full w-full">
              <img
                src={KITTY_IMAGE_SRC}
                alt="Kitty holding a heart-shaped note for Abhinav's 28 May birthday"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-contain object-bottom select-none drop-shadow-[0_12px_20px_rgba(37,33,61,0.18)]"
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

              {/* Warm blushing cheeks (intensifies when hugging the heart) */}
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
                  opacity: giftOpened ? 0.72 : 0.28,
                  scale: giftOpened ? 1.18 : 1,
                }}
                transition={{ duration: 0.55 }}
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
                  opacity: giftOpened ? 0.72 : 0.28,
                  scale: giftOpened ? 1.18 : 1,
                }}
                transition={{ duration: 0.55 }}
              />

              {/* Before tap: tiny heart-shaped note held near paws; After tap: hugs a glowing heart close */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[6%] left-[58%] z-20 -translate-x-1/2"
                initial={false}
                animate={
                  giftOpened
                    ? {
                        scale: [1, 1.25, 1.12],
                        y: [-2, -8, -5],
                        rotate: [0, -8, -4],
                      }
                    : {
                        scale: 1,
                        y: 0,
                        rotate: 6,
                      }
                }
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative flex items-center justify-center">
                  <svg
                    width={giftOpened ? '30' : '24'}
                    height={giftOpened ? '30' : '24'}
                    viewBox="0 0 24 24"
                    fill="#D96B87"
                    className="drop-shadow-[0_4px_10px_rgba(217,107,135,0.45)]"
                  >
                    <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                  </svg>
                  {!giftOpened && (
                    <span className="absolute h-1.5 w-1.5 rounded-full bg-[#FFF4F0]/80" />
                  )}
                </div>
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
