import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { SceneStage } from './AmbientSky';
import catFlowersImg from '../../cat-flowers.webp';

export const KITTY_IMAGE_SRC = catFlowersImg;

interface KittyCharacterProps {
  stage: SceneStage;
}

const SURROUNDING_HEARTS = [
  { id: 'kh1', x: -108, y: -56, delay: 0.2, duration: 4.4, size: 15, color: '#F4B8CC' },
  { id: 'kh2', x: 108, y: -48, delay: 0.9, duration: 4.8, size: 14, color: '#F6D68B' },
  { id: 'kh3', x: -98, y: 46, delay: 1.5, duration: 5.1, size: 13, color: '#C8B8F4' },
  { id: 'kh4', x: 100, y: 54, delay: 0.6, duration: 4.6, size: 16, color: '#D96B87' },
  { id: 'kh5', x: 8, y: -116, delay: 1.1, duration: 5.3, size: 12, color: '#F4B8CC' },
];

export function KittyCharacter({ stage }: KittyCharacterProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isRevealed = stage === 'revealed';
  const isOpening = stage === 'opening';

  return (
    <div className="relative flex items-center justify-center">
      {/* Warm romantic moonlight aura behind kitty (pure radial gradient, no CSS blur) */}
      <motion.div
        className="pointer-events-none absolute rounded-full"
        initial={false}
        animate={{
          opacity: isRevealed ? 0.85 : isOpening ? 0.6 : 0.4,
          scale: isRevealed ? 1.24 : 0.95,
        }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: '280px',
          height: '280px',
          background: isRevealed
            ? 'radial-gradient(circle, rgba(244,184,204,0.38) 0%, rgba(200,184,244,0.22) 44%, rgba(246,214,139,0.1) 64%, transparent 76%)'
            : 'radial-gradient(circle, rgba(244,184,204,0.32) 0%, rgba(246,214,139,0.18) 50%, transparent 74%)',
        }}
      />

      {/* Soft hearts floating around the kitty during the flower reveal */}
      {isRevealed &&
        SURROUNDING_HEARTS.map((heart) => (
          <motion.div
            key={heart.id}
            className="pointer-events-none absolute z-20"
            initial={{ opacity: 0, x: heart.x * 0.55, y: heart.y * 0.55, scale: 0.6 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.7, x: heart.x, y: heart.y, scale: 1 }
                : {
                    opacity: [0, 0.88, 0.55, 0.88, 0],
                    x: heart.x,
                    y: [heart.y + 8, heart.y - 12, heart.y + 8],
                    scale: [0.85, 1.08, 0.9],
                    rotate: [-6, 6, -6],
                  }
            }
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        ))}

      {/* Pop-up zoom + shy bow + gentle flower presentation motion */}
      <motion.div
        className="relative z-10 flex items-center justify-center"
        initial={false}
        animate={
          prefersReducedMotion
            ? {
                scale: isRevealed ? 1.24 : 1,
                y: isRevealed ? -8 : 0,
              }
            : isRevealed
              ? {
                  scale: [1.06, 1.42, 1.32],
                  y: [-6, -16, -8],
                  x: [0, 5, 3],
                  rotate: [0, -3.5, 2.0, 0],
                }
              : isOpening
                ? {
                    scale: 1.08,
                    y: -8,
                    rotate: -2,
                  }
                : {
                    scale: 1,
                    y: 0,
                    x: 0,
                    rotate: 0,
                  }
        }
        transition={{
          duration: isRevealed ? 1.7 : 0.6,
          times: isRevealed ? [0, 0.42, 1] : undefined,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {/* Continuous soft breathing & shy sway */}
        <motion.div
          className="relative"
          animate={
            prefersReducedMotion
              ? undefined
              : isRevealed
                ? {
                    y: [0, -4, 0],
                    rotate: [0, -1.5, 1.2, 0],
                    scale: [1, 1.022, 1],
                  }
                : {
                    y: [0, -4, 0],
                    rotate: [-1.4, 1.4, -1.4],
                  }
          }
          transition={{
            duration: isRevealed ? 4.0 : 4.6,
            repeat: prefersReducedMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Soft glowing highlight behind the offered tulip bouquet on the left */}
          {isRevealed && (
            <div
              className="anim-gpu-pulse pointer-events-none absolute left-[2%] top-[34%] z-0 h-20 w-20 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(246,214,139,0.58) 0%, rgba(244,184,204,0.36) 48%, transparent 72%)',
              }}
            />
          )}

          <div className="relative flex h-44 w-48 items-center justify-center sm:h-52 sm:w-56">
            {!imageError ? (
              <>
                {!imageLoaded && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 rounded-full bg-[#F4B8CC]/20"
                  />
                )}
                <motion.img
                  src={KITTY_IMAGE_SRC}
                  alt="Cute kitty with a pink bow holding a bouquet of pink tulips for Mishuu"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                  initial={false}
                  animate={{
                    scale: isRevealed ? 1.08 : 1,
                    opacity: imageLoaded ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative z-10 h-full w-full object-contain object-center select-none"
                  draggable={false}
                />
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-[#FFF4F0] to-[#F4B8CC]/40 p-4 text-center">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="#D96B87" aria-hidden="true">
                  <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                </svg>
                <span className="mt-2 text-xs font-medium text-[#25213D]">For Mishuu</span>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
