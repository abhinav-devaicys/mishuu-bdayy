import type { CSSProperties } from 'react';
import { motion } from 'motion/react';

export type SceneStage = 'idle' | 'opening' | 'revealed';

interface AmbientSkyProps {
  stage: SceneStage;
}

const STARS = [
  { id: 1, x: '11%', y: '10%', size: 10, delay: '0s', duration: '3.8s', tone: '#F6D68B' },
  { id: 2, x: '84%', y: '13%', size: 12, delay: '0.7s', duration: '4.2s', tone: '#FFF4F0' },
  { id: 3, x: '24%', y: '21%', size: 7, delay: '1.3s', duration: '3.4s', tone: '#C8B8F4' },
  { id: 4, x: '73%', y: '25%', size: 9, delay: '0.4s', duration: '4.5s', tone: '#F6D68B' },
  { id: 5, x: '14%', y: '44%', size: 8, delay: '1.9s', duration: '4.0s', tone: '#F4B8CC' },
  { id: 6, x: '88%', y: '41%', size: 10, delay: '1.1s', duration: '3.6s', tone: '#FFF4F0' },
  { id: 7, x: '48%', y: '8%', size: 8, delay: '0.5s', duration: '4.8s', tone: '#F6D68B' },
  { id: 8, x: '62%', y: '15%', size: 6, delay: '2.2s', duration: '3.9s', tone: '#C8B8F4' },
  { id: 9, x: '34%', y: '12%', size: 7, delay: '1.6s', duration: '4.1s', tone: '#F4B8CC' },
  { id: 10, x: '91%', y: '67%', size: 8, delay: '0.9s', duration: '4.3s', tone: '#F6D68B' },
  { id: 11, x: '9%', y: '72%', size: 9, delay: '1.4s', duration: '3.7s', tone: '#C8B8F4' },
  { id: 12, x: '78%', y: '80%', size: 7, delay: '2.0s', duration: '4.4s', tone: '#FFF4F0' },
];

const SPARKLES = [
  { id: 'sp1', x: '18%', y: '30%', delay: '0.3s', duration: '4.6s' },
  { id: 'sp2', x: '80%', y: '32%', delay: '1.4s', duration: '5.0s' },
  { id: 'sp3', x: '29%', y: '64%', delay: '2.1s', duration: '4.4s' },
  { id: 'sp4', x: '71%', y: '58%', delay: '0.8s', duration: '5.2s' },
  { id: 'sp5', x: '52%', y: '22%', delay: '1.7s', duration: '4.8s' },
];

const GENTLE_HEARTS = [
  { id: 'h1', x: '16%', y: '26%', size: 13, delay: '0.2s', duration: '6.4s', color: '#F4B8CC' },
  { id: 'h2', x: '83%', y: '22%', size: 11, delay: '1.6s', duration: '7.2s', color: '#D96B87' },
  { id: 'h3', x: '12%', y: '58%', size: 10, delay: '2.4s', duration: '6.8s', color: '#C8B8F4' },
  { id: 'h4', x: '86%', y: '56%', size: 12, delay: '1.0s', duration: '7.0s', color: '#F4B8CC' },
  { id: 'h5', x: '22%', y: '83%', size: 11, delay: '0.7s', duration: '6.6s', color: '#D96B87' },
];

export function AmbientSky({ stage }: AmbientSkyProps) {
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

      {/* Soft lavender & gold ambient glow in cream state (pure radial gradient, no heavy CSS blur) */}
      <motion.div
        className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(200,184,244,0.34) 0%, rgba(246,214,139,0.2) 48%, transparent 72%)',
        }}
        animate={{ opacity: isNight ? 0 : 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Dreamy Midnight Violet birthday sky crossfade */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: isNight ? 1 : 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            'radial-gradient(circle at 50% 28%, #3A2F5D 0%, #25213D 54%, #181529 100%)',
        }}
      />

      {/* Subtle moonlit aura behind center stage in night mode (no CSS blur filter) */}
      <motion.div
        className="absolute top-[16%] left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full"
        initial={false}
        animate={{
          opacity: isNight ? 0.65 : 0,
          scale: isNight ? 1 : 0.88,
        }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            'radial-gradient(circle, rgba(244,184,204,0.24) 0%, rgba(200,184,244,0.16) 44%, transparent 70%)',
        }}
      />

      {/* Tiny floating four-point stars (GPU CSS compositor keyframes) */}
      {STARS.map((star) => (
        <div
          key={star.id}
          className="anim-gpu-twinkle absolute"
          style={
            {
              left: star.x,
              top: star.y,
              '--anim-dur': star.duration,
              '--anim-delay': star.delay,
            } as CSSProperties
          }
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
        </div>
      ))}

      {/* Subtle glowing dust sparkles */}
      {SPARKLES.map((sp) => (
        <span
          key={sp.id}
          className="anim-gpu-twinkle absolute h-1.5 w-1.5 rounded-full"
          style={
            {
              left: sp.x,
              top: sp.y,
              backgroundColor: isNight ? '#F6D68B' : '#D96B87',
              '--anim-dur': sp.duration,
              '--anim-delay': sp.delay,
            } as CSSProperties
          }
        />
      ))}

      {/* A few gentle floating hearts */}
      {GENTLE_HEARTS.map((heart) => (
        <div
          key={heart.id}
          className="anim-gpu-heart absolute"
          style={
            {
              left: heart.x,
              top: heart.y,
              '--anim-dur': heart.duration,
              '--anim-delay': heart.delay,
            } as CSSProperties
          }
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill={heart.color}
          >
            <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
          </svg>
        </div>
      ))}
    </div>
  );
}
