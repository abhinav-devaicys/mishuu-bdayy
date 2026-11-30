import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';
import { SmoothImage } from './SmoothImage';

export type ChemistryKittyReaction =
  | 'waiting'
  | 'observing'
  | 'shy-away'
  | 'peek-smile'
  | 'surprised'
  | 'secret-shy';

interface ChemistryKittyProps {
  reaction: ChemistryKittyReaction;
}

export function ChemistryKitty({ reaction }: ChemistryKittyProps) {
  const [blinkActive, setBlinkActive] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Blink twice when observing the 30 March story reply, plus gentle natural blinks
  useEffect(() => {
    if (prefersReducedMotion) return;

    const timers: number[] = [];

    if (reaction === 'observing') {
      // Double blink: blink 1 (150ms), pause (170ms), blink 2 (150ms)
      timers.push(window.setTimeout(() => setBlinkActive(true), 120));
      timers.push(window.setTimeout(() => setBlinkActive(false), 270));
      timers.push(window.setTimeout(() => setBlinkActive(true), 440));
      timers.push(window.setTimeout(() => setBlinkActive(false), 590));
    }

    const interval = window.setInterval(() => {
      setBlinkActive(true);
      timers.push(window.setTimeout(() => setBlinkActive(false), 140));
    }, 4500);

    return () => {
      window.clearInterval(interval);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reaction, prefersReducedMotion]);

  const isShyAway = reaction === 'shy-away' || reaction === 'secret-shy';
  const isPeekSmile = reaction === 'peek-smile';
  const isSurprised = reaction === 'surprised';
  const hasRosyCheeks =
    reaction === 'shy-away' ||
    reaction === 'peek-smile' ||
    reaction === 'surprised' ||
    reaction === 'secret-shy';

  return (
    <div className="relative flex flex-col items-center justify-end">
      {/* Surprised sparkle / heart puff when molecules connect */}
      {isSurprised && !prefersReducedMotion && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.5 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: [6, -14, -18, -24],
            scale: [0.6, 1.15, 1, 0.85],
          }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute -top-3 right-2 z-30 flex items-center gap-1"
          aria-hidden="true"
        >
          <span className="font-serif text-lg font-bold text-[#D96B87]">!</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="#D96B87">
            <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
          </svg>
        </motion.div>
      )}

      {/* Reaction choreography */}
      <motion.div
        className="relative"
        initial={false}
        animate={
          prefersReducedMotion
            ? { x: 0, y: 0, rotate: 0, scale: 1 }
            : isSurprised
              ? {
                  y: [0, -10, 0],
                  scale: [1, 1.07, 1.02],
                  rotate: [0, -2.5, 1.5, 0],
                }
              : isShyAway
                ? {
                    // Looks away shyly to the right
                    x: 8,
                    y: 3,
                    rotate: 7.5,
                    scale: 0.97,
                  }
                : isPeekSmile
                  ? {
                      // Peeks back toward the message on the left
                      x: -4,
                      y: 0,
                      rotate: -4.5,
                      scale: 1.02,
                    }
                  : reaction === 'observing'
                    ? {
                        x: -4,
                        y: -1,
                        rotate: -3.5,
                        scale: 1,
                      }
                    : {
                        x: 0,
                        y: 0,
                        rotate: 0,
                        scale: 1,
                      }
        }
        transition={
          isSurprised
            ? { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
            : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
        }
      >
        {/* Continuous soft idle breathing */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -3, 0] }
          }
          transition={{ duration: 3.8, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
          className="relative h-[116px] w-[124px] sm:h-[130px] sm:w-[138px]"
        >
          <div className="relative h-full w-full">
            <SmoothImage
              src={KITTY_IMAGE_SRC}
              alt="Shy kitty reacting to the 30 March story reply"
              wrapperClassName="h-full w-full rounded-2xl"
              className="h-full w-full object-contain object-bottom select-none"
              fallback={
                <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#FFF4F0]/80 text-xs text-[#25213D]">
                  Kitty
                </div>
              }
            />

              {/* Natural blinking overlay */}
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
                      scaleY: blinkActive ? 1 : 0,
                      opacity: blinkActive ? 0.92 : 0,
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
                      scaleY: blinkActive ? 1 : 0,
                      opacity: blinkActive ? 0.92 : 0,
                    }}
                    transition={{ duration: 0.08 }}
                  />
                </>
              )}

              {/* Warm rosy blush cheeks (radial gradient, zero blur filter) */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '40%',
                  top: '58%',
                  width: '15%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.78) 0%, transparent 72%)',
                }}
                initial={false}
                animate={{
                  opacity: isSurprised ? 0.9 : hasRosyCheeks ? 0.75 : 0.25,
                  scale: isSurprised ? 1.2 : 1,
                }}
                transition={{ duration: 0.45 }}
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: '69%',
                  top: '59%',
                  width: '15%',
                  height: '9%',
                  background: 'radial-gradient(circle, rgba(217,107,135,0.78) 0%, transparent 72%)',
                }}
                initial={false}
                animate={{
                  opacity: isSurprised ? 0.9 : hasRosyCheeks ? 0.75 : 0.25,
                  scale: isSurprised ? 1.2 : 1,
                }}
                transition={{ duration: 0.45 }}
              />

              {/* Subtle tiny happy smile indicator when peeking back */}
              {isPeekSmile && (
                <motion.svg
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 0.85, scale: 1 }}
                  transition={{ duration: 0.45 }}
                  viewBox="0 0 24 14"
                  className="pointer-events-none absolute left-[56%] top-[64%] h-2.5 w-3.5"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4 Q12 11 20 4"
                    fill="none"
                    stroke="#D96B87"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </motion.svg>
              )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
