import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SmoothImage } from './SmoothImage';
import femaleKittyImg from '../../images (2).jpg';

export type CafeFemaleReaction =
  | 'date-sweet'
  | 'notice-mess'
  | 'giggle-start'
  | 'laughing-lol'
  | 'fond-smile';

interface CafeFemaleKittyProps {
  reaction: CafeFemaleReaction;
}

const LOL_BUBBLES = [
  { id: 'lol-main', text: 'LOL 😭', x: 18, y: -34, delay: 0.05, rotate: 8, primary: true },
  { id: 'lol-giggle', text: 'hehe ♡', x: -24, y: -22, delay: 0.38, rotate: -10, primary: false },
  { id: 'lol-haha', text: 'haha!', x: 30, y: -12, delay: 0.72, rotate: 12, primary: false },
];

export function CafeFemaleKitty({ reaction }: CafeFemaleKittyProps) {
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

  const isLaughing = reaction === 'laughing-lol';
  const isGiggleStart = reaction === 'giggle-start';
  const isNotice = reaction === 'notice-mess';
  const isFondSmile = reaction === 'fond-smile';

  const getBodyAnimation = () => {
    if (prefersReducedMotion) {
      return { y: 0, rotate: 0, scale: isLaughing ? 1.04 : 1 };
    }
    switch (reaction) {
      case 'date-sweet':
        return {
          y: [0, -2.5, 0],
          rotate: [1.6, -1.2, 1.6],
          scale: 1,
        };
      case 'notice-mess':
        return {
          y: [0, -6, 0],
          rotate: [0, 4, -2],
          scale: [1, 1.05, 1],
        };
      case 'giggle-start':
        return {
          y: [0, -4, 1, -3],
          rotate: [0, -5, 4, -3],
          scale: [1, 1.03, 1.02],
        };
      case 'laughing-lol':
        return {
          y: [0, -7, 1, -6, 0, -5, 0],
          rotate: [-4, 5, -5, 4.5, -3.5, 3, -4],
          scale: [1, 1.05, 1.01, 1.05, 1],
        };
      case 'fond-smile':
        return {
          y: [0, -3.5, 0],
          rotate: [-1.5, 1.8, -1.5],
          scale: 1.02,
        };
    }
  };

  const getBodyTransition = () => {
    if (prefersReducedMotion) return { duration: 0.25 };
    if (isNotice || isGiggleStart) {
      return { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const };
    }
    if (isLaughing) {
      return { duration: 1.05, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' as const };
    }
    return { duration: 4.4, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' as const };
  };

  return (
    <div className="relative flex items-end justify-center">
      {/* Cute giggle start ("pfft~") -> full "LOL" bubbles when Abhinav drops the burger cheese */}
      <AnimatePresence>
        {isGiggleStart && (
          <motion.span
            key="giggle-start-cue"
            aria-hidden="true"
            initial={{ opacity: 0, y: 6, scale: 0.6 }}
            animate={{ opacity: 1, y: -14, scale: 1 }}
            exit={{ opacity: 0, y: -22, scale: 0.8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute -top-2 right-1 z-30 rounded-xl border border-[#F4B8CC]/70 bg-[#FFF4F0] px-2 py-0.5 font-serif text-[11px] font-semibold italic text-[#D96B87] shadow-xs"
          >
            pfft~
          </motion.span>
        )}
        {isLaughing && (
          <div
            key="lol-bubbles"
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-0 left-0 z-30 flex justify-center"
          >
            {LOL_BUBBLES.map((item) => (
              <motion.span
                key={item.id}
                initial={{ opacity: 0, y: 8, x: item.x * 0.4, scale: 0.4, rotate: 0 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, y: item.y, x: item.x, scale: 1, rotate: item.rotate }
                    : {
                        opacity: [0, 1, 1, 0.85, 0],
                        y: [8, item.y * 0.65, item.y, item.y - 14],
                        x: [item.x * 0.4, item.x, item.x + (item.primary ? 4 : -4)],
                        scale: [0.4, 1.15, 1, 0.92],
                        rotate: [0, item.rotate, -item.rotate * 0.4, item.rotate],
                      }
                }
                transition={{
                  duration: item.primary ? 2.1 : 1.85,
                  delay: item.delay,
                  repeat: prefersReducedMotion ? 0 : Infinity,
                  repeatDelay: 0.25,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`absolute whitespace-nowrap rounded-xl border shadow-sm ${
                  item.primary
                    ? 'border-[#D96B87]/40 bg-[#FFF4F0] px-2.5 py-0.5 font-sans text-[11px] font-bold tracking-wide text-[#D96B87]'
                    : 'border-[#F4B8CC]/60 bg-[#FFF4F0]/95 px-2 py-0.5 font-serif text-[11px] font-semibold italic text-[#D96B87]'
                }`}
              >
                {item.text}
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Cute little heart pop when settling into fond smile */}
      <AnimatePresence>
        {isFondSmile && !prefersReducedMotion && (
          <motion.div
            key="fond-heart"
            initial={{ opacity: 0, y: 8, scale: 0.5 }}
            animate={{
              opacity: [0, 1, 0.85, 0],
              y: [8, -16, -26],
              scale: [0.6, 1.12, 0.9],
            }}
            transition={{
              duration: 2.6,
              repeat: prefersReducedMotion ? 0 : Infinity,
              repeatDelay: 0.8,
              ease: 'easeOut',
            }}
            className="pointer-events-none absolute -top-2 right-2 z-30"
            aria-hidden="true"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#D96B87">
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Female Kitty Portrait */}
      <motion.div
        className="relative"
        initial={false}
        animate={getBodyAnimation()}
        transition={getBodyTransition()}
      >
        <div className="relative h-[98px] w-[98px] sm:h-[112px] sm:w-[112px]">
          <div className="relative h-full w-full">
            <div
              className="h-full w-full overflow-hidden rounded-full border-2 shadow-md"
              style={{
                borderColor: 'rgba(244, 184, 204, 0.88)',
                boxShadow: '0 10px 22px -8px rgba(37, 33, 61, 0.2)',
              }}
            >
              <SmoothImage
                src={femaleKittyImg}
                alt="Madhvi's kitty sitting across the café table laughing"
                wrapperClassName="h-full w-full rounded-full"
                className="h-full w-full scale-[1.12] object-cover object-center select-none"
                fallback={
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#F4B8CC]/30 text-xs text-[#25213D]">
                    Mishuu
                  </div>
                }
              />
            </div>

              {/* Natural blinking when not laughing */}
              {!prefersReducedMotion && !isLaughing && (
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

              {/* Happy laughing squint eyes (^ ^) during LOL */}
              {isLaughing && (
                <>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 18 10"
                    className="pointer-events-none absolute"
                    style={{ left: '28%', top: '33%', width: '15%', height: '11%' }}
                  >
                    <path
                      d="M2 8 Q9 1 16 8"
                      fill="none"
                      stroke="#3E352D"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 18 10"
                    className="pointer-events-none absolute"
                    style={{ left: '47%', top: '37%', width: '15%', height: '11%' }}
                  >
                    <path
                      d="M2 8 Q9 1 16 8"
                      fill="none"
                      stroke="#3E352D"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </>
              )}

              {/* Rosy blush cheeks (brighter when laughing) */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '25%',
                  top: '44%',
                  width: '14%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.8) 0%, transparent 72%)',
                }}
                initial={false}
                animate={{
                  opacity: isLaughing ? 0.92 : isFondSmile ? 0.66 : 0.36,
                  scale: isLaughing ? 1.18 : 1,
                }}
                transition={{ duration: 0.35 }}
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '50%',
                  top: '48%',
                  width: '14%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.8) 0%, transparent 72%)',
                }}
                initial={false}
                animate={{
                  opacity: isLaughing ? 0.92 : isFondSmile ? 0.66 : 0.36,
                  scale: isLaughing ? 1.18 : 1,
                }}
                transition={{ duration: 0.35 }}
              />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
