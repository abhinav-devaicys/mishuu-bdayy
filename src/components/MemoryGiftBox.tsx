import { motion, useReducedMotion } from 'motion/react';

interface MemoryGiftBoxProps {
  isOpen: boolean;
  showTapHint: boolean;
  onOpen: () => void;
}

const SPARKLE_BURST = [
  { id: 'sb1', x: -46, y: -62, size: 12, delay: 0.04, color: '#F6D68B' },
  { id: 'sb2', x: 48, y: -58, size: 11, delay: 0.08, color: '#D96B87' },
  { id: 'sb3', x: -24, y: -88, size: 10, delay: 0.12, color: '#FFF4F0' },
  { id: 'sb4', x: 28, y: -84, size: 13, delay: 0.1, color: '#F6D68B' },
  { id: 'sb5', x: 0, y: -98, size: 14, delay: 0.06, color: '#F4B8CC' },
];

export function MemoryGiftBox({
  isOpen,
  showTapHint,
  onOpen,
}: MemoryGiftBoxProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex flex-col items-center justify-end">
      {/* Subtle tap prompt above the glowing gift */}
      <motion.span
        initial={false}
        animate={{
          opacity: showTapHint && !isOpen ? 0.92 : 0,
          y: showTapHint && !isOpen ? 0 : 4,
        }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none mb-2 font-sans text-[11px] font-medium tracking-wide text-[#D96B87]"
      >
        Tap the gift
      </motion.span>

      <div className="relative flex items-center justify-center">
        {/* Soft sparkle burst when gift opens */}
        {isOpen && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          >
            {SPARKLE_BURST.map((sp) => (
              <motion.div
                key={sp.id}
                className="absolute"
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: sp.x,
                  y: sp.y,
                  scale: [0.4, 1.2, 0.7],
                }}
                transition={{
                  duration: 1.05,
                  delay: sp.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <svg width={sp.size} height={sp.size} viewBox="0 0 24 24" fill={sp.color}>
                  <path d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z" />
                </svg>
              </motion.div>
            ))}
          </div>
        )}

        {/* Heart-shaped Memory Card rising from the open gift */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.45 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1, y: -46, scale: 1 }
                : {
                    opacity: [0, 1, 1],
                    y: [14, -56, -48],
                    scale: [0.45, 1.08, 1],
                  }
            }
            transition={{ duration: 0.95, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute z-20 flex flex-col items-center justify-center"
          >
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full blur-md"
                style={{
                  background:
                    'radial-gradient(circle, rgba(246,214,139,0.68) 0%, rgba(244,184,204,0.4) 60%, transparent 80%)',
                }}
              />
              <svg
                width="68"
                height="62"
                viewBox="0 0 64 58"
                className="relative drop-shadow-[0_8px_18px_rgba(217,107,135,0.45)]"
              >
                <defs>
                  <linearGradient id="memoryHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF4F0" />
                    <stop offset="55%" stopColor="#F8C8D9" />
                    <stop offset="100%" stopColor="#D96B87" />
                  </linearGradient>
                </defs>
                <path
                  d="M32 55.5C30.8 55.5 29.7 55.1 28.9 54.4C14.1 41.7 4.5 33.4 4.5 22.1C4.5 13.4 11.3 6.5 19.9 6.5C24.8 6.5 29.4 8.9 32 12.6C34.6 8.9 39.2 6.5 44.1 6.5C52.7 6.5 59.5 13.4 59.5 22.1C59.5 33.4 49.9 41.7 35.1 54.4C34.3 55.1 33.2 55.5 32 55.5Z"
                  fill="url(#memoryHeartGrad)"
                  stroke="#FFF4F0"
                  strokeWidth="2"
                />
              </svg>
              <span className="absolute pb-1 font-serif text-[13px] font-bold italic text-[#25213D]">
                Us ♡
              </span>
            </div>
          </motion.div>
        )}

        {/* Tappable Glowing Birthday Gift Box */}
        <motion.button
          type="button"
          onClick={onOpen}
          disabled={isOpen}
          aria-label={isOpen ? 'Opened birthday memory gift' : 'Tap to open birthday gift'}
          animate={
            !isOpen && !prefersReducedMotion
              ? {
                  y: [0, -4, 0],
                  scale: showTapHint ? [1, 1.045, 1] : 1,
                }
              : { y: 0, scale: 1 }
          }
          transition={{
            duration: 2.6,
            repeat: !isOpen && !prefersReducedMotion ? Infinity : 0,
            ease: 'easeInOut',
          }}
          whileTap={!isOpen ? { scale: 0.94 } : undefined}
          className="relative flex min-h-[76px] min-w-[84px] cursor-pointer flex-col items-center justify-end rounded-2xl p-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87] disabled:cursor-default"
        >
          {/* Warm gift glow */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-3xl blur-lg"
            animate={{
              opacity: isOpen ? 0.85 : showTapHint ? 0.78 : 0.42,
              scale: isOpen ? 1.2 : 1,
            }}
            transition={{ duration: 0.6 }}
            style={{
              background:
                'radial-gradient(circle, rgba(246,214,139,0.68) 0%, rgba(244,184,204,0.48) 58%, transparent 82%)',
            }}
          />

          {/* Gift Box Lid (lifts & tilts open) */}
          <motion.div
            className="relative z-20 -mb-1 flex flex-col items-center"
            initial={false}
            animate={
              isOpen
                ? {
                    y: -26,
                    x: -14,
                    rotate: -28,
                    opacity: 0,
                  }
                : {
                    y: 0,
                    x: 0,
                    rotate: 0,
                    opacity: 1,
                  }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Ribbon bow */}
            <div className="flex items-end justify-center gap-0.5">
              <span className="h-2.5 w-3.5 -rotate-12 rounded-full border-2 border-[#F6D68B] bg-[#F6D68B]/40" />
              <span className="h-2.5 w-3.5 rotate-12 rounded-full border-2 border-[#F6D68B] bg-[#F6D68B]/40" />
            </div>
            {/* Lid bar */}
            <div
              className="h-4 w-[76px] rounded-lg border shadow-sm"
              style={{
                background: 'linear-gradient(135deg, #F4B8CC 0%, #D96B87 100%)',
                borderColor: 'rgba(255, 244, 240, 0.75)',
              }}
            />
          </motion.div>

          {/* Gift Box Body */}
          <div
            className="relative z-10 flex h-12 w-[68px] items-center justify-center overflow-hidden rounded-b-xl rounded-t-xs border shadow-md"
            style={{
              background: 'linear-gradient(160deg, #F9CADB 0%, #DF7A96 100%)',
              borderColor: 'rgba(255, 244, 240, 0.75)',
            }}
          >
            {/* Vertical gold ribbon */}
            <div className="h-full w-3 bg-gradient-to-b from-[#F6D68B] to-[#E6B863]" />
            {/* Inner light glow when open */}
            {isOpen && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1 top-0 h-4 blur-xs"
                style={{ backgroundColor: 'rgba(255, 244, 240, 0.85)' }}
              />
            )}
          </div>
        </motion.button>
      </div>
    </div>
  );
}
