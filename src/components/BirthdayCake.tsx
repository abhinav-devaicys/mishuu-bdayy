import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export type CakeCutState = 'idle' | 'cutting' | 'sliced';

interface BirthdayCakeProps {
  /** Number of candles still lit (starts at 5, decrements sequentially to 0) */
  litCandles: number;
  /** Whether smoke wisps should appear on recently blown candles */
  showSmoke: boolean;
  /** Cake cutting animation state */
  cutState: CakeCutState;
}

const CANDLES = [
  { id: 'c1', x: 56, color: '#F4B8CC', stripe: '#FFF4F0', height: 24 },
  { id: 'c2', x: 78, color: '#F6D68B', stripe: '#FFF4F0', height: 27 },
  { id: 'c3', x: 100, color: '#D96B87', stripe: '#F6D68B', height: 30 },
  { id: 'c4', x: 122, color: '#C8B8F4', stripe: '#FFF4F0', height: 27 },
  { id: 'c5', x: 144, color: '#F4B8CC', stripe: '#FFF4F0', height: 24 },
];

const SLICE_BURST = [
  { id: 'sb1', x: 16, y: -34, color: '#D96B87', kind: 'heart' as const },
  { id: 'sb2', x: 42, y: -26, color: '#F6D68B', kind: 'sparkle' as const },
  { id: 'sb3', x: 28, y: -52, color: '#F4B8CC', kind: 'heart' as const },
  { id: 'sb4', x: -6, y: -40, color: '#F6D68B', kind: 'sparkle' as const },
];

export function BirthdayCake({
  litCandles,
  showSmoke,
  cutState,
}: BirthdayCakeProps) {
  const prefersReducedMotion = useReducedMotion();
  const anyCandleLit = litCandles > 0;
  const isSliced = cutState === 'sliced';
  const isCutting = cutState === 'cutting';

  return (
    <div className="relative flex flex-col items-center justify-end">
      {/* Warm Candlelight Glow Halo */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-1/2 h-44 w-52 -translate-x-1/2 rounded-full blur-2xl"
        animate={{
          opacity: anyCandleLit ? (prefersReducedMotion ? 0.7 : [0.58, 0.85, 0.62]) : 0.25,
          scale: anyCandleLit ? [0.97, 1.04, 0.98] : 0.92,
        }}
        transition={{
          duration: anyCandleLit ? 2.4 : 0.9,
          repeat: anyCandleLit && !prefersReducedMotion ? Infinity : 0,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(circle, rgba(246,214,139,0.58) 0%, rgba(244,184,204,0.34) 55%, transparent 80%)',
        }}
      />

      {/* Cake Topper: "Happy Birthday Mishuu" */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-20 -mb-2 flex flex-col items-center"
      >
        <div
          className="rounded-xl border border-[#F6D68B]/80 px-3 py-1 text-center shadow-[0_6px_16px_rgba(0,0,0,0.28)]"
          style={{
            background: 'linear-gradient(135deg, #FFF4F0 0%, #FCE5EE 100%)',
          }}
        >
          <p className="font-serif text-[12px] font-bold italic tracking-wide text-[#D96B87] sm:text-[13px]">
            Happy Birthday Mishuu
          </p>
        </div>
        {/* Two delicate champagne-gold topper picks */}
        <div className="flex w-16 justify-between px-2">
          <span className="h-3.5 w-[1.5px] bg-[#F6D68B]" />
          <span className="h-3.5 w-[1.5px] bg-[#F6D68B]" />
        </div>
      </motion.div>

      {/* Main Cake Stage */}
      <div className="relative h-[168px] w-[200px] sm:h-[184px] sm:w-[218px]">
        {/* Animated Cake Knife slicing gently through the cake */}
        <AnimatePresence>
          {isCutting && (
            <motion.div
              key="cake-knife"
              aria-hidden="true"
              initial={{ opacity: 0, x: 32, y: -38, rotate: -22 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: [32, 18, 16, 28],
                y: [-38, -2, 22, -16],
                rotate: [-22, -12, -5, -15],
              }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute top-14 right-5 z-40"
            >
              <svg width="78" height="36" viewBox="0 0 84 36" className="drop-shadow-md">
                {/* Metallic silver-cream blade */}
                <path
                  d="M4 22 C14 26, 36 25, 52 17 L48 11 L6 17 C3 18, 2 20, 4 22 Z"
                  fill="#FFF8F5"
                  stroke="#D8D2E8"
                  strokeWidth="1.2"
                />
                {/* Champagne-gold handle */}
                <rect
                  x="48"
                  y="9"
                  width="30"
                  height="8"
                  rx="4"
                  transform="rotate(-14 48 9)"
                  fill="#F6D68B"
                  stroke="#FFF4F0"
                  strokeWidth="1"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Heart & Sparkle Burst when cake is sliced */}
        {isSliced && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-16 z-40"
          >
            {SLICE_BURST.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: item.x,
                  y: item.y,
                  scale: [0.4, 1.15, 0.7],
                }}
                transition={{ duration: 1.0, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="absolute"
              >
                {item.kind === 'heart' ? (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill={item.color}>
                    <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill={item.color}>
                    <path d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z" />
                  </svg>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Main Cake SVG (with candles, flames, smoke, frosting drips, and cut notch) */}
        <svg
          viewBox="0 0 200 176"
          className="relative z-10 h-full w-full overflow-visible drop-shadow-[0_14px_26px_rgba(0,0,0,0.4)]"
          aria-label="Decorated pink and cream birthday cake for Mishuu"
        >
          <defs>
            <linearGradient id="cakeBodyPink" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F8C8D9" />
              <stop offset="50%" stopColor="#F4B8CC" />
              <stop offset="100%" stopColor="#DF8DA8" />
            </linearGradient>
            <linearGradient id="cakeTopTier" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF4F0" />
              <stop offset="65%" stopColor="#FBE5EE" />
              <stop offset="100%" stopColor="#F4C7D8" />
            </linearGradient>
            <linearGradient id="cakeStandGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E6BE6C" />
              <stop offset="50%" stopColor="#FFF0C2" />
              <stop offset="100%" stopColor="#D7AA54" />
            </linearGradient>
          </defs>

          {/* Pedestal Cake Stand */}
          <ellipse cx="100" cy="166" rx="40" ry="6" fill="url(#cakeStandGold)" />
          <rect x="91" y="148" width="18" height="17" rx="4" fill="url(#cakeStandGold)" />
          <ellipse cx="100" cy="147" rx="82" ry="12" fill="#FFF4F0" stroke="#F6D68B" strokeWidth="2" />

          {/* Bottom Tier Cake Body */}
          <path
            d="M32 96 L32 142 C32 150 62 155 100 155 C138 155 168 150 168 142 L168 96 Z"
            fill="url(#cakeBodyPink)"
          />
          {/* Bottom Tier Top Rim */}
          <ellipse cx="100" cy="96" rx="68" ry="11" fill="#FDECF2" />

          {/* Cream Frosting Drip over Bottom Tier */}
          <path
            d="M32 96 C32 103 42 106 46 112 C49 116 54 114 55 108 C57 103 65 104 68 111 C71 117 77 115 79 107 C82 102 90 103 93 112 C96 119 104 118 106 109 C109 103 117 104 120 111 C123 116 129 115 131 107 C134 102 143 103 147 110 C151 116 158 113 160 105 C163 101 168 100 168 96 C168 90 138 85 100 85 C62 85 32 90 32 96 Z"
            fill="#FFF4F0"
          />

          {/* Tiny Decorative Hearts along Bottom Tier */}
          <path d="M54 134 C54 132 51 130.5 49.5 132 C48 130.5 45 132 45 134 C45 136.5 49.5 139.5 49.5 139.5 C49.5 139.5 54 136.5 54 134 Z" fill="#D96B87" fillOpacity="0.85" />
          <path d="M84 139 C84 137 81 135.5 79.5 137 C78 135.5 75 137 75 139 C75 141.5 79.5 144.5 79.5 144.5 C79.5 144.5 84 141.5 84 139 Z" fill="#FFF4F0" fillOpacity="0.9" />
          <path d="M118 139 C118 137 115 135.5 113.5 137 C112 135.5 109 137 109 139 C109 141.5 113.5 144.5 113.5 144.5 C113.5 144.5 118 141.5 118 139 Z" fill="#D96B87" fillOpacity="0.85" />

          {/* Pearl Piping Dots around Stand Base */}
          {[42, 54, 67, 81, 95, 109, 123, 137, 150].map((cx) => (
            <circle key={cx} cx={cx} cy={147} r="3.2" fill="#FFF4F0" stroke="#F4B8CC" strokeWidth="0.7" />
          ))}

          {/* Upper Tier Cake Body */}
          <path
            d="M48 62 L48 93 C48 99 71 103 100 103 C129 103 152 99 152 93 L152 62 Z"
            fill="url(#cakeTopTier)"
          />
          <ellipse cx="100" cy="62" rx="52" ry="9" fill="#FFF8F5" />

          {/* Blush Pink Icing Swirl & Pearl Accents on Upper Tier */}
          <path
            d="M48 62 C54 68 62 68 67 63 C73 69 82 69 88 64 C94 70 105 70 111 64 C117 69 126 69 132 63 C138 68 146 68 152 62"
            fill="none"
            stroke="#F4B8CC"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {[62, 82, 100, 118, 138].map((cx) => (
            <circle key={`pearl-${cx}`} cx={cx} cy={83} r="2.2" fill="#F6D68B" />
          ))}

          {/* Clean Cut Notch on Right Side when Cake is Sliced */}
          {isSliced && (
            <g>
              <path
                d="M128 102 L152 96 L152 146 L128 151 Z"
                fill="#D87E9B"
                opacity="0.92"
              />
              <path
                d="M128 118 L152 112 L152 116 L128 122 Z"
                fill="#FFF4F0"
              />
              <path
                d="M128 134 L152 128 L152 132 L128 138 Z"
                fill="#FFF4F0"
              />
            </g>
          )}

          {/* 5 Birthday Candles on Upper Tier */}
          {CANDLES.map((candle, index) => {
            const isLit = index < litCandles;
            const justBlewOut = !isLit && showSmoke;
            const candleTopY = 60 - candle.height;

            return (
              <g key={candle.id}>
                {/* Candle Stick */}
                <rect
                  x={candle.x - 3}
                  y={candleTopY}
                  width="6"
                  height={candle.height}
                  rx="2.5"
                  fill={candle.color}
                  stroke="#FFF4F0"
                  strokeWidth="0.7"
                />
                {/* Diagonal stripe */}
                <line
                  x1={candle.x - 2}
                  y1={candleTopY + 6}
                  x2={candle.x + 2}
                  y2={candleTopY + 10}
                  stroke={candle.stripe}
                  strokeWidth="1.3"
                />
                <line
                  x1={candle.x - 2}
                  y1={candleTopY + 14}
                  x2={candle.x + 2}
                  y2={candleTopY + 18}
                  stroke={candle.stripe}
                  strokeWidth="1.3"
                />
                {/* Wick */}
                <line
                  x1={candle.x}
                  y1={candleTopY}
                  x2={candle.x}
                  y2={candleTopY - 3.5}
                  stroke="#25213D"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* Glowing Flickering Flame */}
                {isLit && (
                  <motion.g
                    style={{ transformOrigin: `${candle.x}px ${candleTopY - 4}px` }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : {
                            scaleY: [1, 1.14, 0.94, 1.08, 1],
                            scaleX: [1, 0.92, 1.06, 0.96, 1],
                            rotate: [-3, 3, -2, 2, -3],
                          }
                    }
                    transition={{
                      duration: 1.2 + index * 0.12,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <circle
                      cx={candle.x}
                      cy={candleTopY - 9}
                      r="8"
                      fill="#F6D68B"
                      fillOpacity="0.35"
                    />
                    <path
                      d={`M${candle.x} ${candleTopY - 16} C${candle.x + 4} ${candleTopY - 11}, ${candle.x + 3.5} ${candleTopY - 4}, ${candle.x} ${candleTopY - 4} C${candle.x - 3.5} ${candleTopY - 4}, ${candle.x - 4} ${candleTopY - 11}, ${candle.x} ${candleTopY - 16} Z`}
                      fill="#F6D68B"
                    />
                    <path
                      d={`M${candle.x} ${candleTopY - 12.5} C${candle.x + 2} ${candleTopY - 9.5}, ${candle.x + 1.8} ${candleTopY - 5}, ${candle.x} ${candleTopY - 5} C${candle.x - 1.8} ${candleTopY - 5}, ${candle.x - 2} ${candleTopY - 9.5}, ${candle.x} ${candleTopY - 12.5} Z`}
                      fill="#FFF8DC"
                    />
                  </motion.g>
                )}

                {/* Gentle Rising Smoke Wisp when Blown Out */}
                {justBlewOut && !prefersReducedMotion && (
                  <motion.path
                    d={`M${candle.x} ${candleTopY - 4} Q${candle.x - 4} ${candleTopY - 14} ${candle.x + 2} ${candleTopY - 22} T${candle.x - 1} ${candleTopY - 34}`}
                    fill="none"
                    stroke="#FFF4F0"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: [0, 0.65, 0], y: [-2, -16] }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Clean Separated Cake Slice Sliding Onto Side Plate */}
        <AnimatePresence>
          {isSliced && (
            <motion.div
              key="separated-cake-slice"
              initial={{ opacity: 0, x: -16, y: -10, scale: 0.85 }}
              animate={{ opacity: 1, x: 24, y: 8, scale: 1, rotate: 4 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-2 z-30"
            >
              <svg width="64" height="58" viewBox="0 0 64 58" className="drop-shadow-lg">
                {/* Small side plate */}
                <ellipse cx="32" cy="48" rx="28" ry="6.5" fill="#FFF4F0" stroke="#F6D68B" strokeWidth="1.5" />
                {/* Cake slice wedge showing layers */}
                <polygon points="16,22 46,16 46,44 16,46" fill="#F4B8CC" stroke="#FFF4F0" strokeWidth="1" />
                {/* Cream sponge layers inside slice */}
                <polygon points="16,29 46,24 46,27 16,32" fill="#FFF4F0" />
                <polygon points="16,37 46,33 46,36 16,40" fill="#FFF4F0" />
                {/* Top frosting triangle */}
                <polygon points="16,22 30,12 46,16" fill="#FFF8F5" />
                {/* Tiny berry/heart garnish */}
                <circle cx="31" cy="14" r="3" fill="#D96B87" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
