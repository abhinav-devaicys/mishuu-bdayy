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
        className="pointer-events-none mb-2 font-sans text-[11px] font-semibold tracking-wide text-[#B84B69]"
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

        {/* Helium Heart-Shaped "Us ♡" Balloon floating up from the open gift */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, x: 0, scale: 0.35, rotate: -6 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1, y: -112, x: 0, scale: 1, rotate: 0 }
                : {
                    opacity: [0, 1, 1, 1],
                    y: [18, -42, -98, -126],
                    x: [0, -9, 7, 0],
                    scale: [0.35, 0.92, 1.05, 1],
                    rotate: [-6, 5, -4, 0],
                  }
            }
            transition={{ duration: 2.1, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute z-20 flex flex-col items-center justify-center"
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -11, 0],
                      x: [-3, 5, -3],
                      rotate: [-3.5, 3.5, -3.5],
                    }
              }
              transition={{
                duration: 4.0,
                delay: prefersReducedMotion ? 0 : 2.1,
                repeat: prefersReducedMotion ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              className="relative flex flex-col items-center"
              style={{ transformOrigin: 'bottom center' }}
            >
              {/* Soft golden-pink helium balloon glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 top-0 bottom-12 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(246,214,139,0.54) 0%, rgba(244,184,204,0.38) 48%, transparent 72%)',
                }}
              />

              {/* Glossy inflated heart balloon SVG */}
              <div className="relative flex items-center justify-center">
                <svg
                  width="76"
                  height="72"
                  viewBox="0 0 72 68"
                  className="relative"
                >
                  <defs>
                    <radialGradient id="usBalloonGrad" cx="34%" cy="26%" r="74%">
                      <stop offset="0%" stopColor="#FFF4F0" />
                      <stop offset="30%" stopColor="#F9BFD3" />
                      <stop offset="76%" stopColor="#E67A98" />
                      <stop offset="100%" stopColor="#C95676" />
                    </radialGradient>
                  </defs>
                  {/* Heart balloon body */}
                  <path
                    d="M36 58.5C34.7 58.5 33.5 58.1 32.6 57.3C16.2 43.7 5.5 34.6 5.5 22.4C5.5 12.9 13.1 5.5 22.6 5.5C28.1 5.5 33.2 8.1 36 12.2C38.8 8.1 43.9 5.5 49.4 5.5C58.9 5.5 66.5 12.9 66.5 22.4C66.5 34.6 55.8 43.7 39.4 57.3C38.5 58.1 37.3 58.5 36 58.5Z"
                    fill="url(#usBalloonGrad)"
                    stroke="#FFF4F0"
                    strokeWidth="1.8"
                  />
                  {/* Glossy specular arc on upper-left lobe */}
                  <path
                    d="M14.5 20C14.9 14.4 19.3 10.9 24.4 11.1"
                    fill="none"
                    stroke="rgba(255,255,255,0.78)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="15.1" cy="26" r="1.5" fill="rgba(255,255,255,0.7)" />
                  {/* Pinched balloon knot */}
                  <path
                    d="M33.1 58.7L38.9 58.7L37.4 63.2C37.1 63.9 34.9 63.9 34.6 63.2Z"
                    fill="#D96B87"
                    stroke="#FFF4F0"
                    strokeWidth="1.2"
                  />
                </svg>

                <span
                  className="absolute pb-2.5 font-serif text-[15px] font-bold italic tracking-tight text-[#25213D]"
                  style={{ textShadow: '0 1px 2px rgba(255, 244, 240, 0.85)' }}
                >
                  Us ♡
                </span>
              </div>

              {/* Long trailing wavy balloon ribbon string */}
              <svg
                width="20"
                height="68"
                viewBox="0 0 20 68"
                className="-mt-1.5 overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M10 0 C16 10, 4 21, 11 33 C17 44, 5 55, 10 68"
                  fill="none"
                  stroke="#F6D68B"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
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
            className="pointer-events-none absolute -inset-5 rounded-3xl"
            animate={{
              opacity: isOpen ? 0.85 : showTapHint ? 0.78 : 0.42,
              scale: isOpen ? 1.15 : 1,
            }}
            transition={{ duration: 0.6 }}
            style={{
              background:
                'radial-gradient(circle, rgba(246,214,139,0.58) 0%, rgba(244,184,204,0.38) 50%, transparent 72%)',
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
                className="pointer-events-none absolute inset-x-1 top-0 h-5"
                style={{
                  background: 'linear-gradient(180deg, rgba(255, 244, 240, 0.85) 0%, transparent 100%)',
                }}
              />
            )}
          </div>
        </motion.button>
      </div>
    </div>
  );
}
