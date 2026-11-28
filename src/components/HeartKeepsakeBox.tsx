import { motion, useReducedMotion } from 'motion/react';

interface HeartKeepsakeBoxProps {
  isOpen: boolean;
  isHugged: boolean;
}

const KEEPSAKE_FLOATING_HEARTS = [
  { id: 'kh1', x: -18, y: -56, size: 12, delay: 0.08, duration: 2.8, color: '#D96B87' },
  { id: 'kh2', x: 16, y: -68, size: 14, delay: 0.28, duration: 3.1, color: '#F4B8CC' },
  { id: 'kh3', x: -4, y: -82, size: 11, delay: 0.45, duration: 2.9, color: '#F6D68B' },
  { id: 'kh4', x: 24, y: -48, size: 10, delay: 0.65, duration: 2.7, color: '#C8B8F4' },
];

export function HeartKeepsakeBox({ isOpen, isHugged }: HeartKeepsakeBoxProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="relative flex items-center justify-center"
      initial={false}
      animate={
        isHugged
          ? { x: -16, y: 2, scale: 1.03, rotate: -4 }
          : { x: 0, y: 0, scale: 1, rotate: 0 }
      }
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Warm keepsake glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-full blur-lg"
        animate={{
          opacity: isOpen ? 0.82 : 0.42,
          scale: isOpen ? 1.15 : 1,
        }}
        transition={{ duration: 0.6 }}
        style={{
          background:
            'radial-gradient(circle, rgba(246,214,139,0.62) 0%, rgba(244,184,204,0.45) 58%, transparent 82%)',
        }}
      />

      {/* Tiny glowing hearts floating out once opened */}
      {isOpen &&
        !prefersReducedMotion &&
        KEEPSAKE_FLOATING_HEARTS.map((heart) => (
          <motion.div
            key={heart.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-30"
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
            animate={{
              opacity: [0, 0.95, 0.8, 0],
              x: heart.x,
              y: [0, heart.y * 0.55, heart.y],
              scale: [0.45, 1.12, 0.85],
              rotate: [-6, 8, -4],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              repeatDelay: 0.9,
              ease: 'easeOut',
            }}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </motion.div>
        ))}

      {/* Heart-Shaped Keepsake Box */}
      <div className="relative h-[80px] w-[88px] sm:h-[88px] sm:w-[96px]">
        {/* Base Box Body (3D Heart Silhouette) */}
        <svg
          viewBox="0 0 96 88"
          className="relative z-10 h-full w-full drop-shadow-[0_10px_18px_rgba(37,33,61,0.16)]"
          aria-label="Heart-shaped keepsake box"
        >
          <defs>
            <linearGradient id="keepsakeBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F9CADB" />
              <stop offset="55%" stopColor="#E488A5" />
              <stop offset="100%" stopColor="#C95F7E" />
            </linearGradient>
            <linearGradient id="keepsakeInsideGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF4F0" />
              <stop offset="100%" stopColor="#F6D68B" />
            </linearGradient>
          </defs>

          {/* Lower box depth wall */}
          <path
            d="M48 82 C46.2 82 44.5 81.4 43.2 80.3 C22.5 62.6 9 50.8 9 35.6 C9 23.6 18.4 14.2 30.2 14.2 C37.2 14.2 43.9 17.6 48 22.8 C52.1 17.6 58.8 14.2 65.8 14.2 C77.6 14.2 87 23.6 87 35.6 C87 50.8 73.5 62.6 52.8 80.3 C51.5 81.4 49.8 82 48 82 Z"
            fill="url(#keepsakeBodyGrad)"
            stroke="#FFF4F0"
            strokeWidth="2"
          />

          {/* Warm golden inner rim visible when open */}
          {isOpen && (
            <path
              d="M48 72 C46.6 72 45.3 71.5 44.2 70.6 C27.2 56.1 16 46.4 16 34.4 C16 25.4 23 18.6 31.8 18.6 C37.7 18.6 43.4 21.6 48 26.2 C52.6 21.6 58.3 18.6 64.2 18.6 C73 18.6 80 25.4 80 34.4 C80 46.4 68.8 56.1 51.8 70.6 C50.7 71.5 49.4 72 48 72 Z"
              fill="url(#keepsakeInsideGrad)"
              fillOpacity="0.88"
            />
          )}

          {/* Tiny golden clasp on front rim */}
          <circle cx="48" cy="72" r="4.2" fill="#F6D68B" stroke="#FFF4F0" strokeWidth="1.2" />
        </svg>

        {/* Heart-Shaped Keepsake Lid (lifts and tilts back when opened) */}
        <motion.svg
          viewBox="0 0 96 88"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full drop-shadow-sm"
          style={{ transformOrigin: '24% 22%' }}
          initial={false}
          animate={
            isOpen
              ? {
                  y: -24,
                  x: -8,
                  rotate: -28,
                  scale: 0.92,
                  opacity: 0.9,
                }
              : {
                  y: -4,
                  x: 0,
                  rotate: 0,
                  scale: 1,
                  opacity: 1,
                }
          }
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <defs>
            <linearGradient id="keepsakeLidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF4F0" />
              <stop offset="45%" stopColor="#F8C6D8" />
              <stop offset="100%" stopColor="#E17C9A" />
            </linearGradient>
          </defs>
          <path
            d="M48 77 C46.2 77 44.5 76.4 43.2 75.3 C22.5 57.6 9 45.8 9 30.6 C9 18.6 18.4 9.2 30.2 9.2 C37.2 9.2 43.9 12.6 48 17.8 C52.1 12.6 58.8 9.2 65.8 9.2 C77.6 9.2 87 18.6 87 30.6 C87 45.8 73.5 57.6 52.8 75.3 C51.5 76.4 49.8 77 48 77 Z"
            fill="url(#keepsakeLidGrad)"
            stroke="#F6D68B"
            strokeWidth="2.2"
          />
          {/* Delicate ribbon bow accent on lid */}
          <path
            d="M48 36 C42 29, 34 31, 38 38 C41 42, 46 39, 48 36 C50 39, 55 42, 58 38 C62 31, 54 29, 48 36 Z"
            fill="#F6D68B"
          />
        </motion.svg>
      </div>
    </motion.div>
  );
}
