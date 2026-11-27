import { motion, useReducedMotion } from 'motion/react';

export type SceneStage = 'idle' | 'opening' | 'revealed';

interface AmbientSkyProps {
  stage: SceneStage;
}

const STARS = [
  { id: 1, x: '11%', y: '10%', size: 10, delay: 0, duration: 3.8, tone: '#F6D68B' },
  { id: 2, x: '84%', y: '13%', size: 12, delay: 0.7, duration: 4.2, tone: '#FFF4F0' },
  { id: 3, x: '24%', y: '21%', size: 7, delay: 1.3, duration: 3.4, tone: '#C8B8F4' },
  { id: 4, x: '73%', y: '25%', size: 9, delay: 0.4, duration: 4.5, tone: '#F6D68B' },
  { id: 5, x: '14%', y: '44%', size: 8, delay: 1.9, duration: 4.0, tone: '#F4B8CC' },
  { id: 6, x: '88%', y: '41%', size: 10, delay: 1.1, duration: 3.6, tone: '#FFF4F0' },
  { id: 7, x: '48%', y: '8%', size: 8, delay: 0.5, duration: 4.8, tone: '#F6D68B' },
  { id: 8, x: '62%', y: '15%', size: 6, delay: 2.2, duration: 3.9, tone: '#C8B8F4' },
  { id: 9, x: '34%', y: '12%', size: 7, delay: 1.6, duration: 4.1, tone: '#F4B8CC' },
  { id: 10, x: '91%', y: '67%', size: 8, delay: 0.9, duration: 4.3, tone: '#F6D68B' },
  { id: 11, x: '9%', y: '72%', size: 9, delay: 1.4, duration: 3.7, tone: '#C8B8F4' },
  { id: 12, x: '78%', y: '80%', size: 7, delay: 2.0, duration: 4.4, tone: '#FFF4F0' },
];

const SPARKLES = [
  { id: 'sp1', x: '18%', y: '30%', delay: 0.3, duration: 4.6 },
  { id: 'sp2', x: '80%', y: '32%', delay: 1.4, duration: 5.0 },
  { id: 'sp3', x: '29%', y: '64%', delay: 2.1, duration: 4.4 },
  { id: 'sp4', x: '71%', y: '58%', delay: 0.8, duration: 5.2 },
  { id: 'sp5', x: '52%', y: '22%', delay: 1.7, duration: 4.8 },
];

const GENTLE_HEARTS = [
  { id: 'h1', x: '16%', y: '26%', size: 13, delay: 0.2, duration: 6.4, color: '#F4B8CC' },
  { id: 'h2', x: '83%', y: '22%', size: 11, delay: 1.6, duration: 7.2, color: '#D96B87' },
  { id: 'h3', x: '12%', y: '58%', size: 10, delay: 2.4, duration: 6.8, color: '#C8B8F4' },
  { id: 'h4', x: '86%', y: '56%', size: 12, delay: 1.0, duration: 7.0, color: '#F4B8CC' },
  { id: 'h5', x: '22%', y: '83%', size: 11, delay: 0.7, duration: 6.6, color: '#D96B87' },
];

export function AmbientSky({ stage }: AmbientSkyProps) {
  const prefersReducedMotion = useReducedMotion();
  const isNight = stage !== 'idle';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Daytime / Before-tap soft Birthday Cream & Blush Pink gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 24%, #FFF4F0 0%, #FCE5EC 48%, #F4B8CC 115%)',
        }}
      />

      {/* Soft lavender & gold ambient glow in cream state */}
      <motion.div
        className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(200,184,244,0.34) 0%, rgba(246,214,139,0.22) 52%, transparent 75%)',
        }}
        animate={{ opacity: isNight ? 0 : 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Dreamy Midnight Violet birthday sky crossfade */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: isNight ? 1 : 0 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            'radial-gradient(circle at 50% 28%, #3A2F5D 0%, #25213D 54%, #181529 100%)',
        }}
      />

      {/* Subtle moonlit aura behind center stage in night mode */}
      <motion.div
        className="absolute top-[18%] left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full blur-3xl"
        initial={false}
        animate={{
          opacity: isNight ? 0.55 : 0,
          scale: isNight ? 1 : 0.85,
        }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            'radial-gradient(circle, rgba(244,184,204,0.26) 0%, rgba(200,184,244,0.2) 45%, transparent 72%)',
        }}
      />

      {/* Tiny floating four-point stars */}
      {STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute"
          style={{ left: star.x, top: star.y }}
          animate={
            prefersReducedMotion
              ? { opacity: isNight ? 0.72 : 0.48 }
              : {
                  opacity: isNight ? [0.28, 0.95, 0.35] : [0.25, 0.7, 0.25],
                  y: [0, -6, 0],
                  scale: [0.9, 1.12, 0.9],
                }
          }
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: prefersReducedMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg
            width={star.size}
            height={star.size}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z"
              fill={isNight ? star.tone : '#D96B87'}
              fillOpacity={isNight ? 0.85 : 0.42}
            />
          </svg>
        </motion.div>
      ))}

      {/* Subtle glowing dust sparkles */}
      {SPARKLES.map((sp) => (
        <motion.span
          key={sp.id}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            left: sp.x,
            top: sp.y,
            backgroundColor: isNight ? '#F6D68B' : '#D96B87',
            boxShadow: isNight
              ? '0 0 8px rgba(246, 214, 139, 0.8)'
              : '0 0 6px rgba(217, 107, 135, 0.35)',
          }}
          animate={
            prefersReducedMotion
              ? { opacity: isNight ? 0.5 : 0.28 }
              : {
                  opacity: [0.15, isNight ? 0.8 : 0.45, 0.15],
                  scale: [0.8, 1.35, 0.8],
                  y: [0, -8, 0],
                }
          }
          transition={{
            duration: sp.duration,
            delay: sp.delay,
            repeat: prefersReducedMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* A few gentle floating hearts */}
      {GENTLE_HEARTS.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute"
          style={{ left: heart.x, top: heart.y }}
          animate={
            prefersReducedMotion
              ? { opacity: isNight ? 0.35 : 0.45 }
              : {
                  opacity: isNight ? [0.18, 0.48, 0.18] : [0.28, 0.62, 0.28],
                  y: [0, -10, 0],
                  rotate: [-5, 5, -5],
                }
          }
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: prefersReducedMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill={heart.color}
          >
            <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
