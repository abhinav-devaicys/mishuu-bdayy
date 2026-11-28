import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';

export type ScrapbookKittyMood = 'idle' | 'viewing-photo' | 'swiped';

interface ScrapbookKittyProps {
  mood: ScrapbookKittyMood;
}

export function ScrapbookKitty({ mood }: ScrapbookKittyProps) {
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

  const isViewing = mood === 'viewing-photo' || mood === 'swiped';

  return (
    <div className="relative flex shrink-0 items-end justify-center">
      {/* Tiny happy heart reaction when a Polaroid is opened */}
      <AnimatePresence>
        {isViewing && !prefersReducedMotion && (
          <motion.div
            key={`sb-kitty-heart-${mood}`}
            aria-hidden="true"
            initial={{ opacity: 0, y: 6, scale: 0.45 }}
            animate={{ opacity: [0, 1, 0.85, 0], y: [6, -12, -20], scale: [0.5, 1.1, 0.9] }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-2 right-0 z-20"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#D96B87">
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="relative"
        animate={
          prefersReducedMotion
            ? { y: 0, rotate: 0 }
            : mood === 'swiped'
              ? { y: [0, -5, 0], rotate: [-3, 4, 0] }
              : mood === 'viewing-photo'
                ? { y: [0, -4, 0], rotate: [0, 3, 1.5] }
                : { y: [0, -2.5, 0], rotate: [-1.5, 1.5, -1.5] }
        }
        transition={
          mood === 'idle'
            ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
        }
      >
        <div className="relative h-[74px] w-[80px] sm:h-[84px] sm:w-[90px]">
          {!imageError ? (
            <div className="relative h-full w-full">
              <img
                src={KITTY_IMAGE_SRC}
                alt="Kitty admiring the little photo scrapbook"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-contain object-bottom select-none drop-shadow-[0_8px_14px_rgba(37,33,61,0.14)]"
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
                className="pointer-events-none absolute rounded-full blur-[2px]"
                style={{
                  left: '41%',
                  top: '59%',
                  width: '13%',
                  height: '7%',
                  backgroundColor: '#D96B87',
                }}
                animate={{ opacity: isViewing ? 0.68 : 0.32 }}
                transition={{ duration: 0.4 }}
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full blur-[2px]"
                style={{
                  left: '70%',
                  top: '60%',
                  width: '13%',
                  height: '7%',
                  backgroundColor: '#D96B87',
                }}
                animate={{ opacity: isViewing ? 0.68 : 0.32 }}
                transition={{ duration: 0.4 }}
              />
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#FFF4F0]/80 text-[10px] text-[#25213D]">
              Kitty
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
