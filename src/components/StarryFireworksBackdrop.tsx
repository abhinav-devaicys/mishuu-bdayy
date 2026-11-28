import { motion, useReducedMotion } from 'motion/react';

export type SkyMode = 'settling' | 'peaceful' | 'finale';

interface StarryFireworksBackdropProps {
  mode: SkyMode;
}

const TWINKLE_STARS = [
  { id: 'fs1', x: '8%', y: '9%', size: 9, delay: 0.1, duration: 3.6, color: '#F6D68B' },
  { id: 'fs2', x: '23%', y: '14%', size: 7, delay: 0.9, duration: 4.2, color: '#FFF4F0' },
  { id: 'fs3', x: '46%', y: '7%', size: 10, delay: 0.4, duration: 3.9, color: '#F6D68B' },
  { id: 'fs4', x: '74%', y: '11%', size: 8, delay: 1.2, duration: 4.5, color: '#F4B8CC' },
  { id: 'fs5', x: '90%', y: '16%', size: 9, delay: 0.6, duration: 3.8, color: '#FFF4F0' },
  { id: 'fs6', x: '13%', y: '31%', size: 7, delay: 1.5, duration: 4.4, color: '#C8B8F4' },
  { id: 'fs7', x: '86%', y: '34%', size: 8, delay: 0.3, duration: 4.1, color: '#F6D68B' },
  { id: 'fs8', x: '16%', y: '68%', size: 8, delay: 1.0, duration: 4.3, color: '#FFF4F0' },
  { id: 'fs9', x: '83%', y: '66%', size: 7, delay: 1.7, duration: 3.9, color: '#F4B8CC' },
  { id: 'fs10', x: '34%', y: '82%', size: 8, delay: 0.7, duration: 4.6, color: '#F6D68B' },
  { id: 'fs11', x: '68%', y: '84%', size: 7, delay: 1.3, duration: 4.0, color: '#C8B8F4' },
];

const FLOATING_HEARTS = [
  { id: 'fh1', x: '12%', y: '44%', size: 12, delay: 0.2, duration: 5.4, color: '#F4B8CC' },
  { id: 'fh2', x: '85%', y: '48%', size: 13, delay: 1.1, duration: 5.8, color: '#D96B87' },
  { id: 'fh3', x: '20%', y: '78%', size: 11, delay: 0.8, duration: 5.2, color: '#F6D68B' },
  { id: 'fh4', x: '79%', y: '75%', size: 12, delay: 1.6, duration: 5.6, color: '#F4B8CC' },
];

const SETTLING_SPARKS = [
  { id: 'ss1', cx: '26%', cy: '22%', color: '#F6D68B' },
  { id: 'ss2', cx: '72%', cy: '19%', color: '#F4B8CC' },
];

interface FireworkConfig {
  id: string;
  x: string;
  y: string;
  color: string;
  secondaryColor: string;
  delay: number;
  repeatDelay: number;
  scale: number;
}

const FINALE_FIREWORKS: FireworkConfig[] = [
  { id: 'fw1', x: '20%', y: '18%', color: '#F6D68B', secondaryColor: '#FFF4F0', delay: 0.1, repeatDelay: 2.2, scale: 1.05 },
  { id: 'fw2', x: '78%', y: '21%', color: '#F4B8CC', secondaryColor: '#F6D68B', delay: 0.75, repeatDelay: 2.4, scale: 1.12 },
  { id: 'fw3', x: '50%', y: '13%', color: '#D96B87', secondaryColor: '#F6D68B', delay: 1.35, repeatDelay: 2.5, scale: 0.95 },
  { id: 'fw4', x: '17%', y: '40%', color: '#C8B8F4', secondaryColor: '#FFF4F0', delay: 1.9, repeatDelay: 2.6, scale: 0.88 },
  { id: 'fw5', x: '83%', y: '42%', color: '#F6D68B', secondaryColor: '#F4B8CC', delay: 2.4, repeatDelay: 2.3, scale: 0.92 },
];

const RAY_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export function StarryFireworksBackdrop({ mode }: StarryFireworksBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Midnight-Violet Starry Sky Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(176deg, #161229 0%, #25213D 52%, #2F254A 84%, #382852 100%)',
        }}
      />

      {/* Soft celestial horizon glow */}
      <div
        className="absolute top-[46%] left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            mode === 'finale'
              ? 'radial-gradient(circle, rgba(246,214,139,0.22) 0%, rgba(244,184,204,0.18) 52%, transparent 78%)'
              : 'radial-gradient(circle, rgba(200,184,244,0.18) 0%, rgba(244,184,204,0.12) 55%, transparent 78%)',
        }}
      />

      {/* Initial settling fireworks from cake celebration that gradually disappear */}
      {mode === 'settling' &&
        !prefersReducedMotion &&
        SETTLING_SPARKS.map((burst) => (
          <motion.div
            key={burst.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: burst.cx, top: burst.cy }}
            initial={{ opacity: 0.78, scale: 0.85 }}
            animate={{ opacity: 0, scale: 1.45 }}
            transition={{ duration: 2.1, ease: 'easeOut' }}
          >
            <svg width="88" height="88" viewBox="0 0 100 100">
              {RAY_ANGLES.map((angle) => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 50 + Math.cos(rad) * 16;
                const y1 = 50 + Math.sin(rad) * 16;
                const x2 = 50 + Math.cos(rad) * 40;
                const y2 = 50 + Math.sin(rad) * 40;
                return (
                  <line
                    key={angle}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={burst.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="4 5"
                  />
                );
              })}
            </svg>
          </motion.div>
        ))}

      {/* Final celebration fireworks animation */}
      {mode === 'finale' &&
        !prefersReducedMotion &&
        FINALE_FIREWORKS.map((fw) => (
          <motion.div
            key={fw.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: fw.x, top: fw.y }}
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{
              opacity: [0, 1, 0.9, 0],
              scale: [0.2 * fw.scale, 1.05 * fw.scale, 1.25 * fw.scale],
            }}
            transition={{
              duration: 1.85,
              delay: fw.delay,
              repeat: Infinity,
              repeatDelay: fw.repeatDelay,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <svg width="104" height="104" viewBox="0 0 104 104">
              {RAY_ANGLES.map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const inner = 12;
                const outer = i % 2 === 0 ? 42 : 31;
                const x1 = 52 + Math.cos(rad) * inner;
                const y1 = 52 + Math.sin(rad) * inner;
                const x2 = 52 + Math.cos(rad) * outer;
                const y2 = 52 + Math.sin(rad) * outer;
                const tipX = 52 + Math.cos(rad) * (outer + 4);
                const tipY = 52 + Math.sin(rad) * (outer + 4);
                return (
                  <g key={angle}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={i % 2 === 0 ? fw.color : fw.secondaryColor}
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeOpacity="0.88"
                    />
                    <circle
                      cx={tipX}
                      cy={tipY}
                      r={i % 2 === 0 ? '2' : '1.4'}
                      fill={i % 2 === 0 ? fw.secondaryColor : fw.color}
                    />
                  </g>
                );
              })}
              <circle cx="52" cy="52" r="3" fill="#FFF4F0" fillOpacity="0.9" />
            </svg>
          </motion.div>
        ))}

      {/* Static celebratory bursts when prefers-reduced-motion is active on finale */}
      {mode === 'finale' && prefersReducedMotion && (
        <>
          <div className="absolute top-[16%] left-[18%] opacity-65">
            <svg width="72" height="72" viewBox="0 0 104 104">
              {RAY_ANGLES.map((angle) => {
                const rad = (angle * Math.PI) / 180;
                return (
                  <line
                    key={angle}
                    x1={52 + Math.cos(rad) * 14}
                    y1={52 + Math.sin(rad) * 14}
                    x2={52 + Math.cos(rad) * 38}
                    y2={52 + Math.sin(rad) * 38}
                    stroke="#F6D68B"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
          </div>
          <div className="absolute top-[18%] right-[16%] opacity-65">
            <svg width="72" height="72" viewBox="0 0 104 104">
              {RAY_ANGLES.map((angle) => {
                const rad = (angle * Math.PI) / 180;
                return (
                  <line
                    key={angle}
                    x1={52 + Math.cos(rad) * 14}
                    y1={52 + Math.sin(rad) * 14}
                    x2={52 + Math.cos(rad) * 38}
                    y2={52 + Math.sin(rad) * 38}
                    stroke="#F4B8CC"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
          </div>
        </>
      )}

      {/* Tiny glowing twinkling stars */}
      {TWINKLE_STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute"
          style={{ left: star.x, top: star.y }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.65 }
              : {
                  opacity: [0.3, 0.95, 0.3],
                  scale: [0.85, 1.15, 0.85],
                  y: [0, -3, 0],
                }
          }
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: prefersReducedMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z"
              fill={star.color}
              fillOpacity="0.9"
            />
          </svg>
        </motion.div>
      ))}

      {/* Subtle floating hearts */}
      {FLOATING_HEARTS.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute"
          style={{ left: heart.x, top: heart.y }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.5 }
              : {
                  opacity: [0.22, 0.72, 0.22],
                  y: [0, -11, 0],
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
          <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
            <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
