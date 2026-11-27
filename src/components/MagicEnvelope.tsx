import { motion, useReducedMotion } from 'motion/react';
import type { SceneStage } from './AmbientSky';

interface MagicEnvelopeProps {
  stage: SceneStage;
  onTap?: () => void;
}

const BURST_PARTICLES = [
  { id: 1, x: -58, y: -92, delay: 0.05, kind: 'heart', color: '#F4B8CC', size: 16 },
  { id: 2, x: 54, y: -98, delay: 0.08, kind: 'heart', color: '#D96B87', size: 15 },
  { id: 3, x: -24, y: -124, delay: 0.12, kind: 'star', color: '#F6D68B', size: 14 },
  { id: 4, x: 26, y: -116, delay: 0.1, kind: 'heart', color: '#C8B8F4', size: 14 },
  { id: 5, x: -82, y: -56, delay: 0.14, kind: 'star', color: '#FFF4F0', size: 12 },
  { id: 6, x: 84, y: -62, delay: 0.15, kind: 'star', color: '#F6D68B', size: 13 },
  { id: 7, x: 0, y: -138, delay: 0.06, kind: 'heart', color: '#F4B8CC', size: 18 },
  { id: 8, x: -42, y: -70, delay: 0.18, kind: 'star', color: '#C8B8F4', size: 11 },
  { id: 9, x: 42, y: -74, delay: 0.16, kind: 'star', color: '#FFF4F0', size: 11 },
];

export function MagicEnvelope({ stage, onTap }: MagicEnvelopeProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOpening = stage === 'opening';
  const isRevealed = stage === 'revealed';
  const isOpen = isOpening || isRevealed;

  return (
    <motion.div
      className="relative flex items-center justify-center"
      initial={false}
      animate={{
        opacity: isRevealed ? 0 : 1,
        y: isRevealed ? 36 : isOpening ? 8 : 0,
        scale: isRevealed ? 0.86 : isOpening ? 1.04 : 1,
      }}
      transition={{
        duration: isRevealed ? 0.75 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Burst of glowing hearts and sparkles when envelope opens */}
      {isOpen && !prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          {BURST_PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              className="absolute"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
              animate={{
                opacity: [0, 1, 0],
                x: p.x,
                y: p.y,
                scale: [0.4, 1.15, 0.7],
              }}
              transition={{
                duration: 1.15,
                delay: p.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {p.kind === 'heart' ? (
                <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                  <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                </svg>
              ) : (
                <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                  <path d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z" />
                </svg>
              )}
            </motion.div>
          ))}
        </div>
      )}

      <motion.button
        type="button"
        onClick={onTap}
        disabled={stage !== 'idle'}
        aria-label="Open birthday envelope"
        className="group relative flex h-[108px] w-[166px] cursor-pointer items-center justify-center rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87] disabled:cursor-default sm:h-[118px] sm:w-[180px]"
        style={{ perspective: '700px' }}
        animate={
          stage === 'idle' && !prefersReducedMotion
            ? { y: [0, -5, 0] }
            : { y: 0 }
        }
        transition={{
          duration: 3.6,
          repeat: stage === 'idle' && !prefersReducedMotion ? Infinity : 0,
          ease: 'easeInOut',
        }}
      >
        {/* Warm aura behind envelope */}
        <motion.div
          className="pointer-events-none absolute -inset-3 rounded-3xl blur-xl"
          animate={{
            opacity: isOpening ? 0.95 : 0.55,
            scale: isOpening ? 1.15 : 1,
          }}
          transition={{ duration: 0.7 }}
          style={{
            background:
              'radial-gradient(circle, rgba(246,214,139,0.52) 0%, rgba(244,184,204,0.36) 55%, transparent 78%)',
          }}
        />

        {/* Envelope Base Body */}
        <div
          className="relative h-full w-full overflow-hidden rounded-2xl border shadow-lg"
          style={{
            background: 'linear-gradient(155deg, #FFF9F7 0%, #FCE6EE 60%, #F7D4E1 100%)',
            borderColor: 'rgba(217, 107, 135, 0.25)',
            boxShadow: '0 14px 32px -12px rgba(217, 107, 135, 0.35)',
          }}
        >
          {/* Inner glowing letter peek */}
          <motion.div
            className="absolute inset-x-3 top-2 bottom-3 rounded-xl"
            initial={false}
            animate={{
              y: isOpen ? -18 : 6,
              opacity: isOpen ? 1 : 0.7,
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background:
                'linear-gradient(180deg, #FFFDFB 0%, #FFF4F0 60%, #F6D68B 140%)',
              boxShadow: isOpen ? '0 0 22px rgba(246, 214, 139, 0.65)' : 'none',
            }}
          />

          {/* Side and bottom envelope folds */}
          <svg
            viewBox="0 0 180 118"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 10 L90 70 L180 10 L180 118 L0 118 Z"
              fill="#FBE4EC"
              stroke="rgba(217,107,135,0.18)"
              strokeWidth="1"
            />
            <path
              d="M0 118 L90 58 L180 118 Z"
              fill="#FFF4F0"
              stroke="rgba(217,107,135,0.2)"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Animated Top Flap */}
        <motion.div
          className="pointer-events-none absolute top-0 left-0 right-0 h-[66px] origin-top"
          style={{ transformStyle: 'preserve-3d' }}
          initial={false}
          animate={{
            rotateX: isOpen ? 172 : 0,
            zIndex: isOpen ? 0 : 20,
          }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox="0 0 180 66" className="h-full w-full drop-shadow-sm" preserveAspectRatio="none">
            <path
              d="M2 2 Q90 6 178 2 L90 62 Z"
              fill="#F8D2DF"
              stroke="rgba(217,107,135,0.28)"
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>

        {/* Champagne Gold & Rose Berry Heart Wax Seal */}
        <motion.div
          className="pointer-events-none absolute z-30 flex h-10 w-10 items-center justify-center rounded-full shadow-md"
          style={{
            top: '38%',
            background: 'radial-gradient(circle at 35% 30%, #F6D68B 0%, #D96B87 72%, #B8526E 100%)',
            boxShadow: '0 4px 12px rgba(217, 107, 135, 0.45)',
          }}
          initial={false}
          animate={{
            scale: isOpen ? 0.4 : 1,
            opacity: isOpen ? 0 : 1,
            y: isOpen ? -16 : 0,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFF4F0">
            <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
          </svg>
        </motion.div>
      </motion.button>
    </motion.div>
  );
}
