import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';

export type CafeKittyStage =
  | 'shy-first'
  | 'pretend-bite'
  | 'surprised-mess'
  | 'napkin-blush'
  | 'smile-heart';

interface CafeDateKittyProps {
  stage: CafeKittyStage;
}

export function CafeDateKitty({ stage }: CafeDateKittyProps) {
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

  const isShyOrBlushing = stage === 'shy-first' || stage === 'napkin-blush';
  const isDeepBlush = stage === 'napkin-blush';
  const showNapkin = stage === 'napkin-blush';
  const showSurprise = stage === 'surprised-mess';
  const showOfferedHeart = stage === 'smile-heart';

  const getBodyAnimation = () => {
    if (prefersReducedMotion) {
      return { y: 0, rotate: 0, scale: 1 };
    }
    switch (stage) {
      case 'shy-first':
        return {
          y: [0, -2.5, 0],
          rotate: [-2.6, -0.8, -2.6],
          scale: 1,
        };
      case 'pretend-bite':
        return {
          y: [0, 4, 0, 3, 0],
          rotate: [0, 3.2, -1, 2.5, 0],
          scale: [1, 1.03, 1],
        };
      case 'surprised-mess':
        return {
          y: [0, -10, -2],
          rotate: [-3, 2.5, 0],
          scale: [1, 1.07, 1.02],
        };
      case 'napkin-blush':
        return {
          y: [2, 4, 2],
          rotate: [-3.5, -1.5, -3.5],
          scale: 0.99,
        };
      case 'smile-heart':
        return {
          y: [0, -4, 0],
          rotate: [-1, 1.5, -1],
          scale: 1.02,
        };
    }
  };

  const getBodyTransition = () => {
    if (prefersReducedMotion) return { duration: 0.25 };
    if (stage === 'surprised-mess') {
      return { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const };
    }
    if (stage === 'pretend-bite') {
      return { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const };
    }
    return { duration: 3.8, repeat: Infinity, ease: 'easeInOut' as const };
  };

  return (
    <div className="relative flex items-end justify-center">
      {/* Surprised exclamation cue when the cheese spills */}
      <AnimatePresence>
        {showSurprise && (
          <motion.div
            key="surprise-cue"
            initial={{ opacity: 0, y: 6, scale: 0.5 }}
            animate={{ opacity: 1, y: -4, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.7 }}
            transition={{ duration: 0.3 }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-2 z-30 flex h-7 w-7 items-center justify-center rounded-full border border-[#F6D68B] bg-[#FFF4F0] font-serif text-sm font-bold text-[#D96B87] shadow-sm"
          >
            !
          </motion.div>
        )}
      </AnimatePresence>

      {/* Kitty body seated across the café table */}
      <motion.div
        className="relative"
        initial={false}
        animate={getBodyAnimation()}
        transition={getBodyTransition()}
      >
        <div className="relative h-[118px] w-[128px] sm:h-[132px] sm:w-[144px]">
          {!imageError ? (
            <div className="relative h-full w-full">
              <img
                src={KITTY_IMAGE_SRC}
                alt="Kitty sitting across the café table on our first little date"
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
                      scaleY: isBlinking || showSurprise ? 1 : 0,
                      opacity: isBlinking ? 0.9 : showSurprise ? 0.25 : 0,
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
                      scaleY: isBlinking || showSurprise ? 1 : 0,
                      opacity: isBlinking ? 0.9 : showSurprise ? 0.25 : 0,
                    }}
                    transition={{ duration: 0.08 }}
                  />
                </>
              )}

              {/* Warm rosy blushing cheeks */}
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
                  opacity: isDeepBlush ? 0.85 : isShyOrBlushing ? 0.52 : showOfferedHeart ? 0.62 : 0.28,
                  scale: isDeepBlush ? 1.25 : 1.05,
                }}
                transition={{ duration: 0.4 }}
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
                  opacity: isDeepBlush ? 0.85 : isShyOrBlushing ? 0.52 : showOfferedHeart ? 0.62 : 0.28,
                  scale: isDeepBlush ? 1.25 : 1.05,
                }}
                transition={{ duration: 0.4 }}
              />

              {/* Little folded café napkin kitty hides behind when embarrassed */}
              <AnimatePresence>
                {showNapkin && (
                  <motion.div
                    key="cafe-napkin"
                    aria-hidden="true"
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 18, scale: 0.9 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute bottom-[6%] left-[53%] z-20 -translate-x-1/2"
                  >
                    <div
                      className="relative flex h-[34px] w-[56px] flex-col items-center justify-center rounded-t-xl rounded-b-md border shadow-md"
                      style={{
                        background: 'linear-gradient(175deg, #FFF4F0 0%, #FBE6EE 100%)',
                        borderColor: 'rgba(217, 107, 135, 0.32)',
                      }}
                    >
                      <div className="mb-1 w-9 border-t border-dashed border-[#D96B87]/35" />
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="#D96B87" fillOpacity="0.6">
                        <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                      </svg>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tiny glowing heart offered warmly once he smiles again */}
              <AnimatePresence>
                {showOfferedHeart && (
                  <motion.div
                    key="offered-heart"
                    aria-hidden="true"
                    initial={{ opacity: 0, y: 10, scale: 0.45 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0, scale: 1 }
                        : {
                            opacity: 1,
                            y: [0, -5, 0],
                            scale: [0.95, 1.1, 0.98],
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.3 }
                        : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="pointer-events-none absolute right-[8%] bottom-[16%] z-20"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="#D96B87"
                      className="drop-shadow-[0_4px_10px_rgba(217,107,135,0.48)]"
                    >
                      <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>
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
