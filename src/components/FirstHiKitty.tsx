import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KITTY_IMAGE_SRC } from './KittyCharacter';
import { SmoothImage } from './SmoothImage';

interface FirstHiKittyProps {
  visible: boolean;
}

export function FirstHiKitty({ visible }: FirstHiKittyProps) {
  const [phase, setPhase] = useState<'enter' | 'look-away' | 'peek-back'>('enter');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) {
      setPhase('enter');
      return;
    }

    if (prefersReducedMotion) {
      setPhase('peek-back');
      return;
    }

    // Sequence: appear shy -> look away blushing -> peek back at the message
    const t1 = window.setTimeout(() => setPhase('look-away'), 750);
    const t2 = window.setTimeout(() => setPhase('peek-back'), 2150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [visible, prefersReducedMotion]);

  if (!visible) return null;

  const isLookingAway = phase === 'look-away';

  return (
    <motion.div
      initial={{ opacity: 0, x: 24, y: 12, scale: 0.85 }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col items-center justify-end"
    >
      {/* Subtle shy heart above kitty */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 6, scale: 0.6 }}
          animate={{
            opacity: [0, 0.9, 0.6, 0.9],
            y: [6, -6, -3, -7],
            scale: [0.7, 1.05, 0.95, 1.02],
          }}
          transition={{ duration: 3.4, delay: 0.4, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-3 right-3 z-20"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#F4B8CC">
            <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
          </svg>
        </motion.div>
      )}

      {/* Shy look-away then peek-back choreography */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : isLookingAway
              ? {
                  // Looks away shyly to the right with a gentle tilt
                  x: 8,
                  y: 3,
                  rotate: 8,
                  scale: 0.97,
                }
              : phase === 'peek-back'
                ? {
                    // Peeks back softly toward the message on the left
                    x: -5,
                    y: 0,
                    rotate: -4.5,
                    scale: 1.02,
                  }
                : {
                    x: 0,
                    y: 0,
                    rotate: -2,
                    scale: 1,
                  }
        }
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Gentle idle breathing */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -3.5, 0],
                }
          }
          transition={{ duration: 3.8, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
          className="relative h-[122px] w-[128px] sm:h-[144px] sm:w-[156px]"
        >
          <div className="relative h-full w-full">
            <SmoothImage
              src={KITTY_IMAGE_SRC}
              alt="Shy kitty holding his bouquet of pink tulips beside the glowing phone"
              className="h-full w-full object-contain object-bottom select-none"
              placeholderClassName="rounded-2xl bg-[#FFF4F0]/15"
              fallback={
                <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#FFF4F0]/20 text-xs text-[#FFF4F0]">
                  For Mishuu
                </div>
              }
            />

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
                initial={{ opacity: 0.2 }}
                animate={{
                  opacity: isLookingAway ? 0.9 : 0.7,
                  scale: isLookingAway ? 1.2 : 1.05,
                }}
                transition={{ duration: 0.5 }}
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
                initial={{ opacity: 0.2 }}
                animate={{
                  opacity: isLookingAway ? 0.9 : 0.7,
                  scale: isLookingAway ? 1.2 : 1.05,
                }}
                transition={{ duration: 0.5 }}
              />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
