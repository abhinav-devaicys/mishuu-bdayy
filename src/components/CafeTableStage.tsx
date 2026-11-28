import { motion, useReducedMotion } from 'motion/react';

interface CafeTableStageProps {
  burgerTapped: boolean;
  showTapHint: boolean;
  onTapBurger: () => void;
}

export function CafeTableStage({
  burgerTapped,
  showTapHint,
  onTapBurger,
}: CafeTableStageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex w-full max-w-[320px] flex-col items-center">
      {/* Subtle tap prompt above the burger */}
      <motion.span
        initial={false}
        animate={{
          opacity: showTapHint && !burgerTapped ? 0.94 : 0,
          y: showTapHint && !burgerTapped ? 0 : 4,
        }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none -mt-3 mb-1 font-sans text-[11px] font-medium tracking-wide text-[#D96B87]"
      >
        Tap the burger
      </motion.span>

      {/* Café Tabletop */}
      <div className="relative flex w-full flex-col items-center">
        {/* Table Items Row sitting on the café table */}
        <div className="relative z-20 -mb-3 flex w-[274px] items-end justify-between px-3 sm:w-[294px]">
          {/* Left: Two Café Drinks */}
          <div aria-hidden="true" className="relative flex items-end gap-1.5 pb-1">
            {/* Drink 1: Blush Strawberry Iced Drink */}
            <div className="relative flex flex-col items-center">
              {/* Straw */}
              <div className="mb-[-4px] ml-2 h-4 w-1 rotate-12 rounded-full bg-[#D96B87]" />
              {/* Whipped cream top */}
              <div className="h-2.5 w-6 rounded-t-full bg-[#FFF4F0] shadow-xs" />
              {/* Glass */}
              <div
                className="h-7 w-5.5 rounded-b-lg border border-[#FFF4F0]/80 shadow-xs"
                style={{
                  background: 'linear-gradient(180deg, #F8C5D6 0%, #E78CA9 100%)',
                }}
              />
            </div>

            {/* Drink 2: Warm Iced Latte */}
            <div className="relative flex flex-col items-center">
              {/* Straw */}
              <div className="mb-[-4px] -ml-1.5 h-4 w-1 -rotate-12 rounded-full bg-[#C8B8F4]" />
              {/* Foam top */}
              <div className="h-2 w-5.5 rounded-t-full bg-[#FFF4F0] shadow-xs" />
              {/* Glass */}
              <div
                className="h-6.5 w-5 rounded-b-lg border border-[#FFF4F0]/80 shadow-xs"
                style={{
                  background: 'linear-gradient(180deg, #F6DFB8 0%, #D9A77C 100%)',
                }}
              />
            </div>
          </div>

          {/* Center: Interactive Burger + Stretching/Falling Melted Cheese */}
          <div className="relative flex flex-col items-center">
            <motion.button
              type="button"
              onClick={onTapBurger}
              disabled={burgerTapped}
              aria-label={burgerTapped ? 'Burger with melted cheese mess' : 'Tap the cute burger'}
              animate={
                burgerTapped && !prefersReducedMotion
                  ? {
                      x: [0, -4, 5, -2, 0],
                      rotate: [0, -8, 6, -3, 0],
                      y: [0, -3, 1, 0],
                    }
                  : showTapHint && !burgerTapped && !prefersReducedMotion
                    ? {
                        y: [0, -3, 0],
                        scale: [1, 1.045, 1],
                      }
                    : { y: 0, scale: 1 }
              }
              transition={
                burgerTapped
                  ? { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 2.3, repeat: showTapHint && !burgerTapped && !prefersReducedMotion ? Infinity : 0, ease: 'easeInOut' }
              }
              whileTap={!burgerTapped ? { scale: 0.93 } : undefined}
              className="relative flex min-h-[54px] min-w-[68px] cursor-pointer flex-col items-center justify-end rounded-2xl px-1 pb-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87] disabled:cursor-default"
            >
              {/* Soft warm glow around burger */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-full blur-md"
                animate={{
                  opacity: showTapHint && !burgerTapped ? 0.72 : 0.25,
                }}
                style={{
                  background:
                    'radial-gradient(circle, rgba(246,214,139,0.7) 0%, rgba(244,184,204,0.35) 65%, transparent 85%)',
                }}
              />

              {/* Cute Burger SVG */}
              <svg width="56" height="44" viewBox="0 0 60 48" className="relative drop-shadow-sm">
                {/* Cream plate */}
                <ellipse cx="30" cy="43" rx="26" ry="4.5" fill="#FFF4F0" stroke="#F4B8CC" strokeWidth="1.2" />
                {/* Bottom bun */}
                <rect x="11" y="34" width="38" height="7" rx="3.5" fill="#E8B078" />
                {/* Patty */}
                <rect x="9.5" y="27.5" width="41" height="7" rx="3.5" fill="#7D4E42" />
                {/* Melted cheese slice */}
                <path
                  d="M11 26.5H49L46 31.5L39 28.5L32 32.5L23 28.5L15 31Z"
                  fill="#F6D68B"
                />
                {/* Crisp lettuce */}
                <path
                  d="M10 25C13 22.5 16 26.5 19.5 24C23 21.8 26 26 30 24C34 22 37 26.2 40.5 24C44 22 47 26 50 24.5"
                  fill="none"
                  stroke="#9AC68E"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Top toasted bun */}
                <path
                  d="M11 23C11 13.5 19.5 8.5 30 8.5C40.5 8.5 49 13.5 49 23Z"
                  fill="#F2BE86"
                />
                {/* Sesame seeds */}
                <ellipse cx="22" cy="14.5" rx="1.6" ry="0.9" transform="rotate(-15 22 14.5)" fill="#FFF4F0" />
                <ellipse cx="30.5" cy="12.5" rx="1.6" ry="0.9" fill="#FFF4F0" />
                <ellipse cx="38.5" cy="15" rx="1.6" ry="0.9" transform="rotate(15 38.5 15)" fill="#FFF4F0" />
              </svg>
            </motion.button>

            {/* Melted cheese stretch & spill onto the table when tapped */}
            {burgerTapped && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scaleY: 0.2, y: -14 }}
                animate={{ opacity: 1, scaleY: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -right-2 bottom-0 z-30 origin-top"
              >
                <svg width="26" height="22" viewBox="0 0 26 22" className="overflow-visible">
                  {/* Stretching gooey cheese strand from burger to tabletop */}
                  <path
                    d="M6 1 C10 6, 11 11, 14 15 C17 16, 22 17, 21 19.5 C20 21.5, 11 21, 9 19 C7 17, 9 12, 4 5 Z"
                    fill="#F6D68B"
                    stroke="#E7BA5A"
                    strokeWidth="0.9"
                  />
                </svg>
              </motion.div>
            )}
          </div>

          {/* Right: Plate of Fries */}
          <div aria-hidden="true" className="relative flex flex-col items-center pb-1">
            <svg width="46" height="40" viewBox="0 0 48 42" className="drop-shadow-xs">
              {/* Plate */}
              <ellipse cx="24" cy="37" rx="20" ry="3.8" fill="#FFF4F0" stroke="#E4D6F5" strokeWidth="1.1" />
              {/* Crispy golden fries sticking out */}
              <rect x="13" y="11" width="4" height="16" rx="1.5" transform="rotate(-12 13 11)" fill="#F6D68B" stroke="#E2B962" strokeWidth="0.7" />
              <rect x="18" y="8" width="4" height="18" rx="1.5" transform="rotate(-4 18 8)" fill="#F9E0A2" stroke="#E2B962" strokeWidth="0.7" />
              <rect x="23" y="7" width="4" height="19" rx="1.5" fill="#F6D68B" stroke="#E2B962" strokeWidth="0.7" />
              <rect x="28" y="9" width="4" height="17" rx="1.5" transform="rotate(7 28 9)" fill="#F9E0A2" stroke="#E2B962" strokeWidth="0.7" />
              <rect x="32" y="12" width="4" height="15" rx="1.5" transform="rotate(14 32 12)" fill="#F6D68B" stroke="#E2B962" strokeWidth="0.7" />
              {/* Cute pastel pink & cream fry cup */}
              <path
                d="M12 20H36L33 35.5C32.8 36.4 32 37 31 37H17C16 37 15.2 36.4 15 35.5Z"
                fill="#F4B8CC"
                stroke="#FFF4F0"
                strokeWidth="1.2"
              />
              <circle cx="24" cy="28.5" r="2.2" fill="#FFF4F0" fillOpacity="0.85" />
            </svg>
          </div>
        </div>

        {/* Cozy Café Table Surface & Rim */}
        <div
          aria-hidden="true"
          className="relative z-10 h-11 w-full rounded-[26px] border shadow-[0_12px_26px_-8px_rgba(37,33,61,0.16)]"
          style={{
            background: 'linear-gradient(180deg, #FFF4F0 0%, #F7DCE6 58%, #EBC4D6 100%)',
            borderColor: 'rgba(255, 255, 255, 0.88)',
          }}
        >
          {/* Subtle wood-cream table highlight */}
          <div className="mx-5 mt-1.5 h-1.5 rounded-full bg-white/60" />
        </div>
        {/* Table pedestal shadow */}
        <div
          aria-hidden="true"
          className="-mt-1 h-4 w-24 rounded-b-xl opacity-75"
          style={{
            background: 'linear-gradient(180deg, #C8B8F4 0%, rgba(200,184,244,0.15) 100%)',
          }}
        />
      </div>
    </div>
  );
}
