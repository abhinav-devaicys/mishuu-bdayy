import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CafeDateKitty, type CafeKittyStage } from './CafeDateKitty';
import { CafeFemaleKitty, type CafeFemaleReaction } from './CafeFemaleKitty';
import { CafeTableStage } from './CafeTableStage';

interface FirstDateSceneProps {
  onContinue: () => void;
}

type DateStoryPhase = 'intro' | 'burger-mess' | 'quiet-memory';

const FLOATING_HEARTS = [
  { id: 'fdh1', x: '12%', y: '18%', size: 13, delay: 0.2, duration: 5.6, color: '#F4B8CC' },
  { id: 'fdh2', x: '86%', y: '16%', size: 12, delay: 1.0, duration: 5.2, color: '#D96B87' },
  { id: 'fdh3', x: '15%', y: '56%', size: 11, delay: 1.5, duration: 6.0, color: '#C8B8F4' },
  { id: 'fdh4', x: '84%', y: '54%', size: 14, delay: 0.7, duration: 5.8, color: '#F4B8CC' },
];

const CAFE_DUST_MOTES = [
  { id: 'cdm1', x: '22%', y: '32%', size: 3.5, delay: 0.4, duration: 4.8 },
  { id: 'cdm2', x: '44%', y: '26%', size: 4, delay: 1.2, duration: 5.4 },
  { id: 'cdm3', x: '74%', y: '34%', size: 3.5, delay: 0.9, duration: 5.0 },
  { id: 'cdm4', x: '62%', y: '62%', size: 3, delay: 1.7, duration: 4.6 },
];

const TRANSITION_HEARTS = [
  { id: 'fdth1', left: '16%', top: '86%', dx: '10vw', dy: '-96vh', delay: 0.04, size: 17, color: '#D96B87' },
  { id: 'fdth2', left: '62%', top: '88%', dx: '-10vw', dy: '-100vh', delay: 0.14, size: 15, color: '#F4B8CC' },
  { id: 'fdth3', left: '38%', top: '90%', dx: '8vw', dy: '-104vh', delay: 0.08, size: 19, color: '#F6D68B' },
  { id: 'fdth4', left: '80%', top: '84%', dx: '-12vw', dy: '-96vh', delay: 0.18, size: 15, color: '#D96B87' },
];

export function FirstDateScene({ onContinue }: FirstDateSceneProps) {
  const [introLines, setIntroLines] = useState(0);
  const [phase, setPhase] = useState<DateStoryPhase>('intro');
  const [burgerTapped, setBurgerTapped] = useState(false);
  const [messStep, setMessStep] = useState(0);
  const [quietStep, setQuietStep] = useState(0);
  const [kittyStage, setKittyStage] = useState<CafeKittyStage>('shy-first');
  const [femaleReaction, setFemaleReaction] = useState<CafeFemaleReaction>('date-sweet');
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const pushTimer = (id: number) => {
    timersRef.current.push(id);
  };

  useEffect(() => {
    const introDelays = prefersReducedMotion
      ? [100, 220, 340, 460, 580]
      : [400, 1650, 2950, 4250, 5550];

    introDelays.forEach((ms, idx) => {
      pushTimer(
        window.setTimeout(() => {
          setIntroLines(idx + 1);
        }, ms),
      );
    });

    // Kitty shifts from shy to taking a tiny pretend bite once seated together
    pushTimer(
      window.setTimeout(
        () => {
          setKittyStage('pretend-bite');
        },
        prefersReducedMotion ? 500 : 4600,
      ),
    );

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [prefersReducedMotion]);

  const handleTapBurger = () => {
    if (burgerTapped || isTransitioningOut) return;
    setBurgerTapped(true);
    setPhase('burger-mess');
    setKittyStage('surprised-mess');
    setFemaleReaction('notice-mess');

    if (prefersReducedMotion) {
      setMessStep(2);
      setKittyStage('smile-heart');
      setFemaleReaction('laughing-lol');
      pushTimer(
        window.setTimeout(() => {
          setPhase('quiet-memory');
          setFemaleReaction('fond-smile');
          setQuietStep(5);
        }, 900),
      );
      return;
    }

    // 1. Kitty girl notices the cheese spill and starts giggling ("pfft~")
    pushTimer(window.setTimeout(() => setFemaleReaction('giggle-start'), 420));

    // 2. Funny burger caption appears & kitty girl bursts into full LOL laughter
    pushTimer(
      window.setTimeout(() => {
        setMessStep(1);
        setFemaleReaction('laughing-lol');
      }, 950),
    );

    // 3. Male kitty gets embarrassed, blushes, and hides behind napkin while she laughs
    pushTimer(window.setTimeout(() => setKittyStage('napkin-blush'), 1250));

    // 4. Affectionate reflection line appears
    pushTimer(window.setTimeout(() => setMessStep(2), 2750));

    // 5. Male kitty lowers napkin, smiles, and offers tiny heart; female kitty softens into fond smile
    pushTimer(
      window.setTimeout(() => {
        setKittyStage('smile-heart');
        setFemaleReaction('fond-smile');
      }, 4150),
    );

    // 6. Transition smoothly into the quieter emotional moment
    pushTimer(window.setTimeout(() => setPhase('quiet-memory'), 5850));
    pushTimer(window.setTimeout(() => setQuietStep(1), 6150));
    pushTimer(window.setTimeout(() => setQuietStep(2), 7500));
    pushTimer(window.setTimeout(() => setQuietStep(3), 8900));
    pushTimer(window.setTimeout(() => setQuietStep(4), 10450));
    pushTimer(window.setTimeout(() => setQuietStep(5), 11750));
  };

  const handleContinueClick = () => {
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

  const showTapHint = introLines >= 5 && !burgerTapped;
  const showContinueButton = phase === 'quiet-memory' && quietStep >= 5 && !isTransitioningOut;
  const isQuietAtmosphere = phase === 'quiet-memory';

  return (
    <main className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-5 pt-[max(1.1rem,env(safe-area-inset-top))] pb-[max(1.2rem,env(safe-area-inset-bottom))] select-none sm:px-6">
      {/* Warm Café Sunlight & Dreamy Pastel Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            background:
              'linear-gradient(172deg, #FFF4F0 0%, #FCE5EE 48%, #EADCFB 85%, #DFCEF8 100%)',
          }}
        />

        {/* Soft sunlight entering through café window */}
        <motion.div
          className="absolute -top-12 -left-16 h-[380px] w-[260px] rotate-[22deg] rounded-full blur-2xl"
          animate={
            prefersReducedMotion
              ? { opacity: 0.55 }
              : { opacity: isQuietAtmosphere ? [0.42, 0.58, 0.42] : [0.55, 0.78, 0.55] }
          }
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'linear-gradient(180deg, rgba(246,214,139,0.62) 0%, rgba(255,244,240,0.38) 65%, transparent 100%)',
          }}
        />

        {/* Warm ambient café glow behind table */}
        <motion.div
          className="absolute top-[54%] left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          animate={
            prefersReducedMotion
              ? { opacity: 0.55 }
              : { opacity: [0.45, 0.7, 0.45], scale: [0.96, 1.04, 0.96] }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(circle, rgba(246,214,139,0.48) 0%, rgba(244,184,204,0.38) 58%, transparent 82%)',
          }}
        />

        {/* Subtle floating hearts */}
        {FLOATING_HEARTS.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute"
            style={{ left: heart.x, top: heart.y }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.45 }
                : { opacity: [0.22, 0.65, 0.22], y: [0, -10, 0], rotate: [-6, 6, -6] }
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

        {/* Warm sunlit dust motes */}
        {CAFE_DUST_MOTES.map((mote) => (
          <motion.span
            key={mote.id}
            className="absolute rounded-full"
            style={{
              left: mote.x,
              top: mote.y,
              width: mote.size,
              height: mote.size,
              backgroundColor: '#F6D68B',
              boxShadow: '0 0 8px rgba(246, 214, 139, 0.85)',
            }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.45 }
                : { opacity: [0.2, 0.72, 0.2], y: [0, -8, 0] }
            }
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          />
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
        {/* Top Date Label & Story Phases */}
        <div className="flex w-full flex-col items-center pt-0.5 text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#25213D]/65">
            29 MAY · OUR FIRST LITTLE DATE
          </p>

          <div className="mt-2 flex min-h-[148px] w-full flex-col items-center justify-start px-1 sm:min-h-[164px]">
            <AnimatePresence mode="wait">
              {phase === 'intro' && (
                <motion.div
                  key="cafe-intro-lines"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-col items-center space-y-1.5"
                >
                  <motion.p
                    initial={false}
                    animate={{ opacity: introLines >= 1 ? 1 : 0, y: introLines >= 1 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-serif text-[1.12rem] font-semibold italic text-[#D96B87] sm:text-[1.24rem]"
                  >
                    Then came our first meeting as a couple…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: introLines >= 2 ? 1 : 0, y: introLines >= 2 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/88 sm:text-[15px]"
                  >
                    The day after we became US.
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: introLines >= 3 ? 1 : 0, y: introLines >= 3 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/88 sm:text-[15px]"
                  >
                    We were finally sitting together…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: introLines >= 4 ? 1 : 0, y: introLines >= 4 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/85 sm:text-[15px]"
                  >
                    Not just chatting through a screen…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: introLines >= 5 ? 1 : 0, y: introLines >= 5 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-serif text-[1.15rem] font-semibold text-[#25213D] sm:text-[1.25rem]"
                  >
                    But actually sharing a little moment.
                  </motion.p>
                </motion.div>
              )}

              {phase === 'burger-mess' && (
                <motion.div
                  key="cafe-burger-mess"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.55 }}
                  className="flex flex-col items-center space-y-3 pt-2"
                >
                  <motion.div
                    initial={false}
                    animate={{ opacity: messStep >= 1 ? 1 : 0, y: messStep >= 1 ? 0 : 6 }}
                    transition={{ duration: 0.55 }}
                    className="max-w-[310px] rounded-2xl border border-[#F4B8CC]/65 bg-[#FFF4F0]/90 px-4 py-2.5 shadow-xs"
                  >
                    <p
                      className="font-sans text-[13.5px] leading-snug font-semibold text-[#25213D] sm:text-[14.5px]"
                      style={{ textWrap: 'balance' }}
                    >
                      “Remember when I made such a mess with the burger and cheese? 😭”
                    </p>
                  </motion.div>

                  <motion.p
                    initial={false}
                    animate={{ opacity: messStep >= 2 ? 1 : 0, y: messStep >= 2 ? 0 : 8 }}
                    transition={{ duration: 0.65 }}
                    className="max-w-[300px] font-serif text-[1.18rem] leading-snug font-semibold italic text-[#D96B87] sm:text-[1.28rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    “Honestly… even our messy little moments became my favourite memories.”
                  </motion.p>
                </motion.div>
              )}

              {phase === 'quiet-memory' && (
                <motion.div
                  key="cafe-quiet-memory"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65 }}
                  className="flex flex-col items-center space-y-1.5 pt-0.5"
                >
                  <motion.p
                    initial={false}
                    animate={{ opacity: quietStep >= 1 ? 1 : 0, y: quietStep >= 1 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-serif text-[1.1rem] font-semibold italic text-[#D96B87] sm:text-[1.2rem]"
                  >
                    I was nervous…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: quietStep >= 2 ? 1 : 0, y: quietStep >= 2 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/90 sm:text-[15px]"
                  >
                    But being with you felt so natural.
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: quietStep >= 3 ? 1 : 0, y: quietStep >= 3 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-[300px] font-sans text-[13.5px] leading-snug font-medium text-[#25213D]/85 sm:text-[14.5px]"
                    style={{ textWrap: 'balance' }}
                  >
                    And I knew I wanted more little moments like this.
                  </motion.p>

                  <div className="pt-1.5">
                    <motion.p
                      initial={false}
                      animate={{ opacity: quietStep >= 4 ? 1 : 0, y: quietStep >= 4 ? 0 : 6 }}
                      transition={{ duration: 0.6 }}
                      className="font-serif text-[1.06rem] font-medium italic text-[#25213D]/82 sm:text-[1.14rem]"
                    >
                      One little meeting…
                    </motion.p>
                    <motion.p
                      initial={false}
                      animate={{ opacity: quietStep >= 5 ? 1 : 0, y: quietStep >= 5 ? 0 : 6 }}
                      transition={{ duration: 0.65 }}
                      className="font-serif text-[1.16rem] font-semibold text-[#D96B87] sm:text-[1.26rem]"
                      style={{ textWrap: 'balance' }}
                    >
                      A thousand little memories waiting to happen.
                    </motion.p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Middle Café Scene: Sunlit Café Window + Photo Placeholder + Kitty at Table */}
        <div className="relative flex w-full max-w-[344px] flex-1 flex-col items-center justify-end pb-2">
          {/* Upper café wall row: Sunlit window on left, Real Café Photo Frame Placeholder on right during quiet moment */}
          <div className="relative mb-1 flex w-full items-center justify-between px-2">
            {/* Soft illustrated arched café window */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative flex h-[84px] w-[72px] flex-col items-center justify-end overflow-hidden rounded-t-full border-2 border-[#FFF4F0]/90 shadow-xs sm:h-[94px] sm:w-[80px]"
              style={{
                background: 'linear-gradient(170deg, #FFF7E4 0%, #FDE4EC 58%, #E7DAFB 100%)',
              }}
            >
              {/* Window panes */}
              <div className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#FFF4F0]/80" />
              <div className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#FFF4F0]/80" />
              {/* Warm hanging café fairy bulb */}
              <div className="mb-1 h-2.5 w-2.5 rounded-full bg-[#F6D68B] shadow-[0_0_10px_#F6D68B]" />
            </div>
          </div>

          {/* Both kitties sitting together across the café table */}
          <div className="relative z-10 -mb-5 flex items-end justify-center gap-3 sm:gap-5">
            <CafeDateKitty stage={kittyStage} />
            <div className="mb-2">
              <CafeFemaleKitty reaction={femaleReaction} />
            </div>
          </div>

          {/* Interactive Café Table (Drinks, Fries, Tappable Burger) */}
          <div className="relative z-20 flex w-full justify-center">
            <CafeTableStage
              burgerTapped={burgerTapped}
              showTapHint={showTapHint}
              onTapBurger={handleTapBurger}
            />
          </div>
        </div>
      </motion.div>

      {/* Bottom Thumb-Zone Continue CTA */}
      <div className="relative z-20 flex min-h-[62px] w-full max-w-[420px] items-center justify-center">
        <AnimatePresence>
          {showContinueButton && (
            <motion.div
              key="first-date-continue"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0.15 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex w-full justify-center"
            >
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 -inset-y-1 rounded-full blur-xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(244,184,204,0.75) 0%, rgba(246,214,139,0.45) 60%, transparent 80%)',
                  }}
                  animate={{
                    opacity: [0.55, 0.95, 0.55],
                    scale: [0.96, 1.05, 0.96],
                  }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              <motion.button
                type="button"
                onClick={handleContinueClick}
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-8 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87]"
                style={{
                  background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                  boxShadow:
                    '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                }}
              >
                <span className="whitespace-nowrap">Continue our story ♡</span>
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
