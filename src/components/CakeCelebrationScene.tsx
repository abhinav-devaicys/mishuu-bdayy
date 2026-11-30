import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BirthdayCake, type CakeCutState } from './BirthdayCake';
import { CakeCelebrationKitty } from './CakeCelebrationKitty';

interface CakeCelebrationSceneProps {
  onContinue: () => void;
}

type CakeStage = 'candles' | 'wish-revealed' | 'ready-to-cut' | 'final-message';

const NIGHT_STARS = [
  { id: 'ncs1', x: '11%', y: '10%', size: 10, delay: '0.2s', duration: '4.0s', color: '#F6D68B' },
  { id: 'ncs2', x: '86%', y: '12%', size: 11, delay: '0.9s', duration: '4.4s', color: '#FFF4F0' },
  { id: 'ncs3', x: '20%', y: '24%', size: 8, delay: '1.4s', duration: '3.8s', color: '#F4B8CC' },
  { id: 'ncs4', x: '80%', y: '28%', size: 9, delay: '0.6s', duration: '4.2s', color: '#F6D68B' },
  { id: 'ncs5', x: '10%', y: '62%', size: 8, delay: '1.7s', duration: '4.1s', color: '#C8B8F4' },
  { id: 'ncs6', x: '89%', y: '58%', size: 9, delay: '1.1s', duration: '4.5s', color: '#F4B8CC' },
];

const NIGHT_HEARTS = [
  { id: 'nch1', x: '14%', y: '38%', size: 12, delay: '0.4s', duration: '5.5s', color: '#F4B8CC' },
  { id: 'nch2', x: '84%', y: '44%', size: 13, delay: '1.2s', duration: '5.8s', color: '#D96B87' },
  { id: 'nch3', x: '22%', y: '76%', size: 11, delay: '1.8s', duration: '5.2s', color: '#F6D68B' },
];

const WISH_SPARKLES = [
  { id: 'ws1', x: '24%', y: '34%', delay: 0.05 },
  { id: 'ws2', x: '74%', y: '32%', delay: 0.15 },
  { id: 'ws3', x: '36%', y: '24%', delay: 0.25 },
  { id: 'ws4', x: '62%', y: '26%', delay: 0.1 },
  { id: 'ws5', x: '50%', y: '18%', delay: 0.2 },
  { id: 'ws6', x: '18%', y: '50%', delay: 0.3 },
  { id: 'ws7', x: '82%', y: '48%', delay: 0.28 },
];

const TRANSITION_HEARTS = [
  { id: 'ccth1', left: '16%', top: '86%', dx: '10vw', dy: '-96vh', delay: 0.04, size: 17, color: '#F4B8CC' },
  { id: 'ccth2', left: '62%', top: '88%', dx: '-10vw', dy: '-100vh', delay: 0.14, size: 15, color: '#F6D68B' },
  { id: 'ccth3', left: '38%', top: '90%', dx: '8vw', dy: '-104vh', delay: 0.08, size: 19, color: '#D96B87' },
  { id: 'ccth4', left: '80%', top: '84%', dx: '-12vw', dy: '-96vh', delay: 0.18, size: 15, color: '#F4B8CC' },
];

export function CakeCelebrationScene({ onContinue }: CakeCelebrationSceneProps) {
  const [stage, setStage] = useState<CakeStage>('candles');
  const [litCandles, setLitCandles] = useState(5);
  const [blowingStarted, setBlowingStarted] = useState(false);
  const [showSmoke, setShowSmoke] = useState(false);
  const [wishGlowActive, setWishGlowActive] = useState(false);
  const [cutState, setCutState] = useState<CakeCutState>('idle');
  const [kittyCelebrateBurst, setKittyCelebrateBurst] = useState(false);
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const pushTimer = (id: number) => {
    timersRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleBlowCandles = () => {
    if (blowingStarted || stage !== 'candles' || isTransitioningOut) return;
    setBlowingStarted(true);
    setShowSmoke(true);

    if (prefersReducedMotion) {
      setLitCandles(0);
      setWishGlowActive(true);
      setStage('wish-revealed');
      setKittyCelebrateBurst(true);
      pushTimer(
        window.setTimeout(() => {
          setWishGlowActive(false);
          setStage('ready-to-cut');
        }, 1200),
      );
      return;
    }

    // Extinguish the 5 candles sequentially one by one
    [4, 3, 2, 1, 0].forEach((remaining, idx) => {
      pushTimer(
        window.setTimeout(() => {
          setLitCandles(remaining);
        }, idx * 240 + 120),
      );
    });

    // Brief golden room sparkle glow + wish message reveal
    pushTimer(
      window.setTimeout(() => {
        setWishGlowActive(true);
        setStage('wish-revealed');
        setKittyCelebrateBurst(true);
      }, 1250),
    );

    pushTimer(
      window.setTimeout(() => {
        setWishGlowActive(false);
        setKittyCelebrateBurst(false);
      }, 3000),
    );

    // Transition smoothly to the cake cutting prompt
    pushTimer(
      window.setTimeout(() => {
        setStage('ready-to-cut');
      }, 3600),
    );
  };

  const handleCutCake = () => {
    if (cutState !== 'idle' || stage !== 'ready-to-cut' || isTransitioningOut) return;

    if (prefersReducedMotion) {
      setCutState('sliced');
      setStage('final-message');
      setKittyCelebrateBurst(true);
      return;
    }

    setCutState('cutting');

    // Knife finishes gliding through cake -> clean slice separates
    pushTimer(
      window.setTimeout(() => {
        setCutState('sliced');
        setKittyCelebrateBurst(true);
      }, 950),
    );

    // Reveal the final heartfelt birthday message
    pushTimer(
      window.setTimeout(() => {
        setStage('final-message');
      }, 1550),
    );
  };

  const handleNextSurprise = () => {
    if (isTransitioningOut) return;
    setIsTransitioningOut(true);

    pushTimer(
      window.setTimeout(
        () => {
          onContinue();
        },
        prefersReducedMotion ? 320 : 1100,
      ),
    );
  };

  return (
    <main className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-5 pt-[max(1.15rem,env(safe-area-inset-top))] pb-[max(1.3rem,env(safe-area-inset-bottom))] select-none sm:px-6">
      {/* Dreamy Midnight Violet Backdrop with Soft Blush & Champagne-Gold Accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(174deg, #1E1A33 0%, #25213D 52%, #31284F 88%, #3B2B56 100%)',
          }}
        />

        {/* Soft blush-pink & champagne-gold horizon aura (pure radial gradient, no CSS blur) */}
        <motion.div
          className="pointer-events-none absolute top-[52%] left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full"
          animate={{
            opacity: wishGlowActive ? 0.92 : 0.48,
            scale: wishGlowActive ? 1.16 : 1,
          }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(circle, rgba(246,214,139,0.28) 0%, rgba(244,184,204,0.18) 46%, transparent 72%)',
          }}
        />

        {/* Subtle floating stars (GPU CSS keyframes) */}
        {NIGHT_STARS.map((star) => (
          <div
            key={star.id}
            className={`absolute ${prefersReducedMotion ? 'opacity-60' : 'anim-gpu-twinkle'}`}
            style={{
              left: star.x,
              top: star.y,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          >
            <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z"
                fill={star.color}
                fillOpacity="0.88"
              />
            </svg>
          </div>
        ))}

        {/* Tiny floating hearts (GPU CSS keyframes) */}
        {NIGHT_HEARTS.map((heart) => (
          <div
            key={heart.id}
            className={`absolute ${prefersReducedMotion ? 'opacity-50' : 'anim-gpu-heart'}`}
            style={{
              left: heart.x,
              top: heart.y,
              animationDuration: heart.duration,
              animationDelay: heart.delay,
            }}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </div>
        ))}

        {/* Golden Sparkles glowing briefly when candles are blown out */}
        {wishGlowActive &&
          !prefersReducedMotion &&
          WISH_SPARKLES.map((sp) => (
            <motion.div
              key={sp.id}
              className="absolute"
              style={{ left: sp.x, top: sp.y }}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: [0, 1, 0], scale: [0.4, 1.35, 0.7] }}
              transition={{ duration: 1.5, delay: sp.delay, ease: 'easeOut' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#F6D68B">
                <path d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z" />
              </svg>
            </motion.div>
          ))}
      </div>

      {/* Main Mobile-First Content */}
      <motion.div
        className="relative z-10 flex w-full max-w-[420px] flex-1 flex-col items-center justify-between py-0.5"
        animate={{
          opacity: isTransitioningOut ? 0 : 1,
          y: isTransitioningOut ? -10 : 0,
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top Story / Celebration Message Zone */}
        <div className="flex w-full flex-col items-center pt-0.5 text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#F6D68B]/85">
            HAPPY BIRTHDAY, MISHUU
          </p>

          <div
            aria-live="polite"
            className="mt-2.5 flex min-h-[126px] w-full flex-col items-center justify-center px-1 sm:min-h-[140px]"
          >
            <AnimatePresence mode="wait">
              {stage === 'candles' && (
                <motion.div
                  key="msg-candles"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.55 }}
                  className="flex flex-col items-center"
                >
                  <h1
                    className="max-w-[300px] font-serif text-[1.5rem] leading-snug font-semibold italic text-[#FFF4F0] sm:text-[1.72rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    Make a little wish, my love… ♡
                  </h1>
                </motion.div>
              )}

              {stage === 'wish-revealed' && (
                <motion.div
                  key="msg-wish-revealed"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.65 }}
                  className="flex flex-col items-center"
                >
                  <p
                    className="max-w-[310px] font-serif text-[1.34rem] leading-relaxed font-semibold italic text-[#F6D68B] sm:text-[1.48rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    “I hope every little wish in your heart finds its way to you.”
                  </p>
                </motion.div>
              )}

              {stage === 'ready-to-cut' && (
                <motion.div
                  key="msg-ready-to-cut"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.55 }}
                  className="flex flex-col items-center space-y-2"
                >
                  <p
                    className="max-w-[300px] font-sans text-[13.5px] font-medium text-[#F4B8CC]/90 sm:text-[14.5px]"
                    style={{ textWrap: 'balance' }}
                  >
                    I hope every little wish in your heart finds its way to you.
                  </p>
                  <h2
                    className="font-serif text-[1.46rem] leading-snug font-semibold italic text-[#FFF4F0] sm:text-[1.64rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    Now, let&apos;s cut your cake! ♡
                  </h2>
                </motion.div>
              )}

              {stage === 'final-message' && (
                <motion.div
                  key="msg-final"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center space-y-2"
                >
                  <h2
                    className="max-w-[320px] font-serif text-[1.35rem] leading-snug font-semibold text-[#F6D68B] sm:text-[1.52rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    Happy birthday once again, my sweetest Mishuu.
                  </h2>
                  <p
                    className="max-w-[325px] font-sans text-[13px] leading-relaxed font-medium text-[#FFF4F0]/88 sm:text-[14px]"
                    style={{ textWrap: 'balance' }}
                  >
                    I wish I could be right there beside you, celebrating every little moment. Until then, let this little surprise remind you how special you are to me. ♡
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center Stage: Kitty Celebrating Beside the Birthday Cake */}
        <div className="relative flex w-full max-w-[348px] flex-1 items-end justify-center gap-1 pb-3 sm:gap-2">
          {/* Soft floor / tabletop glow anchoring kitty & cake */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 -bottom-1 z-0 h-10 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(244,184,204,0.28) 0%, rgba(246,214,139,0.16) 52%, transparent 76%)',
            }}
          />

          <div className="relative z-20 -mr-2 mb-1">
            <CakeCelebrationKitty celebrateBurst={kittyCelebrateBurst} />
          </div>

          <div className="relative z-10">
            <BirthdayCake
              litCandles={litCandles}
              showSmoke={showSmoke}
              cutState={cutState}
            />
          </div>
        </div>
      </motion.div>

      {/* Bottom Thumb-Zone Interactive CTA */}
      <div className="relative z-20 flex min-h-[68px] w-full max-w-[420px] items-center justify-center">
        <AnimatePresence mode="wait">
          {stage === 'candles' && !blowingStarted && (
            <motion.div
              key="cta-blow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.55 }}
              className="relative flex w-full justify-center"
            >
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="anim-gpu-pulse pointer-events-none absolute inset-x-8 -inset-y-3 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(246,214,139,0.48) 0%, rgba(244,184,204,0.25) 55%, transparent 76%)',
                  }}
                />
              )}

              <motion.button
                type="button"
                onClick={handleBlowCandles}
                aria-label="Blow the birthday candles"
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-7 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#25213D] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6D68B] sm:px-8"
                style={{
                  background: 'linear-gradient(135deg, #FFF4F0 0%, #F6D68B 100%)',
                  boxShadow:
                    '0 10px 26px -6px rgba(246, 214, 139, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
                }}
              >
                <span className="whitespace-nowrap">Blow the candles ✨</span>
              </motion.button>
            </motion.div>
          )}

          {stage === 'ready-to-cut' && cutState === 'idle' && (
            <motion.div
              key="cta-cut"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.45 }}
              className="relative flex w-full justify-center"
            >
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="anim-gpu-pulse pointer-events-none absolute inset-x-8 -inset-y-3 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(244,184,204,0.5) 0%, rgba(246,214,139,0.28) 55%, transparent 76%)',
                  }}
                />
              )}

              <motion.button
                type="button"
                onClick={handleCutCake}
                aria-label="Cut the birthday cake"
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-7 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4B8CC] sm:px-8"
                style={{
                  background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                  boxShadow:
                    '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                }}
              >
                <span className="whitespace-nowrap">Cut the cake 🎂</span>
              </motion.button>
            </motion.div>
          )}

          {stage === 'final-message' && !isTransitioningOut && (
            <motion.div
              key="cta-next-surprise"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.55, delay: prefersReducedMotion ? 0.1 : 0.35 }}
              className="relative flex w-full justify-center"
            >
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="anim-gpu-pulse pointer-events-none absolute inset-x-8 -inset-y-3 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(244,184,204,0.52) 0%, rgba(246,214,139,0.3) 55%, transparent 76%)',
                  }}
                />
              )}

              <motion.button
                type="button"
                onClick={handleNextSurprise}
                aria-label="One last surprise — continue to final letter"
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-7 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4B8CC] sm:px-8"
                style={{
                  background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                  boxShadow:
                    '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                }}
              >
                <span className="whitespace-nowrap">One last surprise… ♡</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Smooth Transition Overlay */}
      {isTransitioningOut && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {TRANSITION_HEARTS.map((item) => (
            <motion.div
              key={item.id}
              style={{ left: item.left, top: item.top }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.6 }}
              animate={{
                x: item.dx,
                y: item.dy,
                opacity: [0, 0.95, 0.8, 0],
                scale: [0.7, 1.15, 0.85],
              }}
              transition={{
                duration: 1.1,
                delay: item.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute"
            >
              <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
                <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
