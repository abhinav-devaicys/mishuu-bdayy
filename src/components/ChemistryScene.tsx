import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChemistryKitty, type ChemistryKittyReaction } from './ChemistryKitty';
import { ChemistryLabDesk } from './ChemistryLabDesk';
import femaleKittyImg from '../../images (2).jpg';

interface ChemistrySceneProps {
  onContinue: () => void;
}

const FLOATING_HEART_BUBBLES = [
  { id: 'hb1', x: '12%', y: '18%', size: 15, delay: 0.2, duration: 6.2, color: '#F4B8CC' },
  { id: 'hb2', x: '84%', y: '15%', size: 13, delay: 1.0, duration: 5.8, color: '#C8B8F4' },
  { id: 'hb3', x: '18%', y: '62%', size: 14, delay: 1.6, duration: 6.6, color: '#D96B87' },
  { id: 'hb4', x: '86%', y: '58%', size: 12, delay: 0.7, duration: 6.0, color: '#F4B8CC' },
  { id: 'hb5', x: '52%', y: '10%', size: 11, delay: 2.1, duration: 5.5, color: '#F6D68B' },
];

const TINY_SPARKLES = [
  { id: 'cs1', x: '24%', y: '28%', delay: 0.4, duration: 4.2, color: '#F6D68B' },
  { id: 'cs2', x: '76%', y: '30%', delay: 1.3, duration: 4.8, color: '#D96B87' },
  { id: 'cs3', x: '10%', y: '44%', delay: 0.9, duration: 4.5, color: '#C8B8F4' },
  { id: 'cs4', x: '88%', y: '42%', delay: 1.8, duration: 4.4, color: '#F6D68B' },
];

const TRANSITION_PARTICLES = [
  { id: 'tp1', left: '14%', top: '82%', dx: '12vw', dy: '-98vh', delay: 0.05, kind: 'heart' as const },
  { id: 'tp2', left: '66%', top: '86%', dx: '-10vw', dy: '-102vh', delay: 0.14, kind: 'molecule' as const },
  { id: 'tp3', left: '34%', top: '88%', dx: '14vw', dy: '-104vh', delay: 0.09, kind: 'molecule' as const },
  { id: 'tp4', left: '80%', top: '80%', dx: '-14vw', dy: '-96vh', delay: 0.2, kind: 'heart' as const },
  { id: 'tp5', left: '22%', top: '90%', dx: '8vw', dy: '-106vh', delay: 0.18, kind: 'heart' as const },
  { id: 'tp6', left: '52%', top: '84%', dx: '-8vw', dy: '-100vh', delay: 0.24, kind: 'molecule' as const },
];

const ROMANTIC_MESSAGE_HEARTS = [
  { id: 'rmh1', left: '16%', top: '54%', dx: -14, dy: -165, size: 16, delay: 0.05, duration: 4.8, color: '#D96B87' },
  { id: 'rmh2', left: '34%', top: '52%', dx: 12, dy: -195, size: 13, delay: 0.35, duration: 5.2, color: '#F4B8CC' },
  { id: 'rmh3', left: '46%', top: '56%', dx: -10, dy: -180, size: 18, delay: 0.18, duration: 5.0, color: '#D96B87' },
  { id: 'rmh4', left: '62%', top: '50%', dx: 16, dy: -175, size: 12, delay: 0.55, duration: 4.6, color: '#C8B8F4' },
  { id: 'rmh5', left: '80%', top: '55%', dx: -12, dy: -190, size: 15, delay: 0.25, duration: 5.4, color: '#F4B8CC' },
  { id: 'rmh6', left: '24%', top: '66%', dx: 14, dy: -155, size: 12, delay: 0.9, duration: 5.1, color: '#F6D68B' },
  { id: 'rmh7', left: '72%', top: '64%', dx: -16, dy: -165, size: 14, delay: 1.2, duration: 4.9, color: '#D96B87' },
  { id: 'rmh8', left: '52%', top: '44%', dx: 10, dy: -150, size: 11, delay: 1.5, duration: 4.7, color: '#F4B8CC' },
];

export function ChemistryScene({ onContinue }: ChemistrySceneProps) {
  const [preStep, setPreStep] = useState(0);
  const [replyVisible, setReplyVisible] = useState(false);
  const [kittyReaction, setKittyReaction] = useState<ChemistryKittyReaction>('waiting');
  const [moleculesBonded, setMoleculesBonded] = useState(false);
  const [postStep, setPostStep] = useState(0);
  const [secretNoteOpen, setSecretNoteOpen] = useState(false);
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const pushTimer = (id: number) => {
    timersRef.current.push(id);
  };

  useEffect(() => {
    const lineDelays = prefersReducedMotion
      ? [100, 220, 340, 460]
      : [400, 1500, 2600, 3700];

    lineDelays.forEach((ms, idx) => {
      pushTimer(
        window.setTimeout(() => {
          setPreStep(idx + 1);
        }, ms),
      );
    });

    // Reveal the story reply chat bubble
    const replyMs = prefersReducedMotion ? 600 : 4650;
    pushTimer(
      window.setTimeout(() => {
        setReplyVisible(true);
      }, replyMs),
    );

    // Pause briefly after the compliment appears, then start kitty reaction sequence
    if (!prefersReducedMotion) {
      pushTimer(window.setTimeout(() => setKittyReaction('observing'), 5350));
      pushTimer(window.setTimeout(() => setKittyReaction('shy-away'), 6450));
      pushTimer(window.setTimeout(() => setKittyReaction('peek-smile'), 7950));
    } else {
      pushTimer(window.setTimeout(() => setKittyReaction('peek-smile'), 850));
    }

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [prefersReducedMotion]);

  const handleBondMolecules = () => {
    if (moleculesBonded || isTransitioningOut) return;
    setMoleculesBonded(true);
    setKittyReaction('surprised');

    const postDelays = prefersReducedMotion
      ? [150, 320, 500]
      : [450, 1750, 3150];

    postDelays.forEach((ms, idx) => {
      pushTimer(
        window.setTimeout(() => {
          setPostStep(idx + 1);
        }, ms),
      );
    });
  };

  const handleToggleSecretNote = () => {
    setSecretNoteOpen((prev) => {
      const next = !prev;
      if (next) {
        setKittyReaction('secret-shy');
      } else if (moleculesBonded) {
        setKittyReaction('surprised');
      } else {
        setKittyReaction('peek-smile');
      }
      return next;
    });
  };

  const handleContinueClick = () => {
    if (isTransitioningOut) return;
    setIsTransitioningOut(true);

    pushTimer(
      window.setTimeout(
        () => {
          onContinue();
        },
        prefersReducedMotion ? 320 : 1150,
      ),
    );
  };

  const showMoleculeHint = kittyReaction === 'peek-smile' && !moleculesBonded;
  const showContinueButton = moleculesBonded && postStep >= 3 && !isTransitioningOut;

  return (
    <main className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] select-none">
      {/* Dreamy Pastel Chemistry Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(168deg, #FFF4F0 0%, #FCEBF2 46%, #EDE4FB 100%)',
          }}
        />

        {/* Soft Blush & Lavender ambient glows */}
        <div
          className="absolute top-[16%] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(244,184,204,0.34) 0%, rgba(200,184,244,0.24) 55%, transparent 78%)',
          }}
        />

        {/* Floating heart-shaped bubbles */}
        {FLOATING_HEART_BUBBLES.map((hb) => (
          <motion.div
            key={hb.id}
            className="absolute"
            style={{ left: hb.x, top: hb.y }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.4 }
                : { opacity: [0.22, 0.58, 0.22], y: [0, -11, 0], rotate: [-6, 6, -6] }
            }
            transition={{
              duration: hb.duration,
              delay: hb.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg width={hb.size} height={hb.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z"
                fill={hb.color}
                fillOpacity="0.45"
                stroke={hb.color}
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>
        ))}

        {/* Tiny sparkles */}
        {TINY_SPARKLES.map((sp) => (
          <motion.div
            key={sp.id}
            className="absolute"
            style={{ left: sp.x, top: sp.y }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.5 }
                : { opacity: [0.2, 0.85, 0.2], scale: [0.85, 1.15, 0.85] }
            }
            transition={{
              duration: sp.duration,
              delay: sp.delay,
              repeat: prefersReducedMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg width="9" height="9" viewBox="0 0 24 24" fill={sp.color}>
              <path d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex w-full max-w-[420px] flex-1 flex-col items-center justify-between py-1"
        animate={{
          opacity: isTransitioningOut ? 0 : 1,
          y: isTransitioningOut ? -10 : 0,
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top Editorial Story Reveal */}
        <div className="flex w-full flex-col items-center pt-1 text-center">
          <p className="font-sans text-[12px] font-medium tracking-[0.08em] text-[#25213D]/60">
            Chapter 3 · A Little Chemistry
          </p>

          <div className="mt-2.5 flex min-h-[118px] w-full flex-col items-center justify-start px-1 sm:min-h-[128px]">
            <AnimatePresence mode="wait">
              {!moleculesBonded ? (
                <motion.div
                  key="chemistry-pre-bond"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-col items-center space-y-1"
                >
                  <motion.p
                    initial={false}
                    animate={{ opacity: preStep >= 1 ? 1 : 0, y: preStep >= 1 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-serif text-[1.15rem] font-semibold italic text-[#D96B87] sm:text-[1.25rem]"
                  >
                    Then came 30 March...
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: preStep >= 2 ? 1 : 0, y: preStep >= 2 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/88 sm:text-[15px]"
                  >
                    You posted a story.
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: preStep >= 3 ? 1 : 0, y: preStep >= 3 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/88 sm:text-[15px]"
                  >
                    I replied.
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: preStep >= 4 ? 1 : 0, y: preStep >= 4 ? 0 : 6 }}
                    transition={{ duration: 0.6 }}
                    className="font-sans text-[14px] font-medium text-[#25213D]/88 sm:text-[15px]"
                  >
                    And then came a compliment...
                  </motion.p>
                </motion.div>
              ) : (
                <motion.div
                  key="chemistry-post-bond"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  className="flex flex-col items-center space-y-1.5"
                >
                  <motion.p
                    initial={false}
                    animate={{ opacity: postStep >= 1 ? 1 : 0, y: postStep >= 1 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="max-w-[300px] font-sans text-[14px] leading-snug font-medium text-[#25213D]/88 sm:text-[15px]"
                    style={{ textWrap: 'balance' }}
                  >
                    Maybe it wasn&apos;t just chemistry between the pegs...
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: postStep >= 2 ? 1 : 0, y: postStep >= 2 ? 0 : 6 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-[305px] font-serif text-[1.28rem] leading-snug font-semibold italic text-[#D96B87] sm:text-[1.4rem]"
                    style={{ textWrap: 'balance' }}
                  >
                    Maybe there was a little chemistry between us too. ♡
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: postStep >= 3 ? 1 : 0, y: postStep >= 3 ? 0 : 6 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-[310px] pt-0.5 font-sans text-[13.5px] leading-snug font-medium text-[#25213D]/80 sm:text-[14.5px]"
                    style={{ textWrap: 'balance' }}
                  >
                    Little by little, our conversations became my favourite part of the day.
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Middle Stage: Softly Glowing Phone Story Reply + Shy Kitty */}
        <div className="relative flex w-full max-w-[336px] items-end justify-between gap-2 px-1">
          {/* Glowing Story-Reply Mini Phone */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-1"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-3xl blur-lg"
              style={{
                background:
                  'radial-gradient(circle, rgba(244,184,204,0.45) 0%, rgba(200,184,244,0.3) 60%, transparent 82%)',
              }}
            />

            <div
              className="relative flex flex-col gap-2 overflow-hidden rounded-[22px] border-2 p-2.5 shadow-lg"
              style={{
                background:
                  'linear-gradient(165deg, #FFFDFB 0%, #FFF2F6 60%, #F1EAFC 100%)',
                borderColor: 'rgba(244, 184, 204, 0.85)',
              }}
            >
              {/* Story Preview Mini Header */}
              <div className="flex items-center gap-1.5 border-b border-[#25213D]/8 pb-1.5">
                <img
                  src={femaleKittyImg}
                  alt="Mishuu story avatar"
                  referrerPolicy="no-referrer"
                  className="h-5 w-5 rounded-full border border-[#D96B87]/50 object-cover"
                />
                <div className="flex flex-col leading-none">
                  <span className="font-sans text-[10px] font-semibold text-[#25213D]">
                    Mishuu&apos;s story
                  </span>
                  <span className="mt-0.5 font-sans text-[8.5px] font-medium text-[#25213D]/50">
                    30 March
                  </span>
                </div>
              </div>

              {/* Story Reply Chat Bubble */}
              <motion.div
                initial={false}
                animate={{
                  opacity: replyVisible ? 1 : 0.18,
                  scale: replyVisible ? 1 : 0.94,
                  y: replyVisible ? 0 : 4,
                }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="self-end rounded-[14px] rounded-br-[4px] px-2.5 py-2 shadow-sm"
                style={{
                  background: 'linear-gradient(135deg, #9C83EE 0%, #D96B87 100%)',
                }}
              >
                <p className="font-sans text-[11px] leading-snug font-medium text-[#FFF4F0] sm:text-[11.5px]">
                  {replyVisible
                    ? '“U really know the chemistry of being beautiful”'
                    : '•••'}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Kitty Companion Reacting Beside the Phone */}
          <div className="relative z-20 shrink-0">
            <ChemistryKitty reaction={kittyReaction} />
          </div>
        </div>

        {/* Interactive Chemistry Desk + Bonding Molecules + Hidden Test Tube */}
        <div className="flex w-full justify-center pb-1">
          <ChemistryLabDesk
            moleculesBonded={moleculesBonded}
            showMoleculeHint={showMoleculeHint}
            secretNoteOpen={secretNoteOpen}
            onBondMolecules={handleBondMolecules}
            onToggleSecretNote={handleToggleSecretNote}
          />
        </div>
      </motion.div>

      {/* Bottom Thumb-Zone Navigation */}
      <div className="relative z-20 flex min-h-[60px] w-full max-w-[420px] items-center justify-center">
        <AnimatePresence>
          {showContinueButton && (
            <motion.div
              key="chemistry-keep-going"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full justify-center"
            >
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 -inset-y-1 rounded-full blur-xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(244,184,204,0.72) 0%, rgba(200,184,244,0.42) 60%, transparent 80%)',
                  }}
                  animate={{
                    opacity: [0.5, 0.9, 0.5],
                    scale: [0.96, 1.05, 0.96],
                  }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              <motion.button
                type="button"
                onClick={handleContinueClick}
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex min-h-[50px] cursor-pointer items-center justify-center rounded-full px-8 py-3 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87]"
                style={{
                  background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                  boxShadow:
                    '0 10px 26px -6px rgba(217, 107, 135, 0.5), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                }}
              >
                <span className="whitespace-nowrap">Keep going, my love ♡</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Heart Overlay triggered when the chemistry compliment message appears */}
      {replyVisible && !isTransitioningOut && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        >
          {ROMANTIC_MESSAGE_HEARTS.map((heart) => (
            <motion.div
              key={heart.id}
              style={{ left: heart.left, top: heart.top }}
              initial={{ opacity: 0, x: 0, y: 8, scale: 0.5 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.45, x: 0, y: -16, scale: 1 }
                  : {
                      opacity: [0, 0.82, 0.65, 0],
                      x: [0, heart.dx * 0.5, heart.dx, heart.dx * 0.8],
                      y: [8, heart.dy * 0.45, heart.dy * 0.8, heart.dy],
                      scale: [0.55, 1.1, 0.95, 0.75],
                      rotate: [-8, 10, -6, 8],
                    }
              }
              transition={{
                duration: heart.duration,
                delay: heart.delay,
                repeat: prefersReducedMotion ? 0 : Infinity,
                repeatDelay: 0.8,
                ease: 'easeOut',
              }}
              className="absolute"
            >
              <svg
                width={heart.size}
                height={heart.size}
                viewBox="0 0 24 24"
                fill={heart.color}
                className="drop-shadow-[0_2px_8px_rgba(217,107,135,0.35)]"
              >
                <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      {/* Transition Out: Floating Hearts & Tiny Glowing Molecules */}
      {isTransitioningOut && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {TRANSITION_PARTICLES.map((item) => (
            <motion.div
              key={item.id}
              style={{ left: item.left, top: item.top }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.7 }}
              animate={{
                x: item.dx,
                y: item.dy,
                opacity: [0, 0.95, 0.85, 0],
                scale: [0.75, 1.12, 0.9],
              }}
              transition={{
                duration: 1.15,
                delay: item.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute"
            >
              {item.kind === 'heart' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#D96B87">
                  <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                </svg>
              ) : (
                <div className="flex items-center">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#F4B8CC] shadow-[0_0_10px_#F4B8CC]" />
                  <span className="h-[2px] w-3 bg-[#F6D68B]" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[#C8B8F4] shadow-[0_0_10px_#C8B8F4]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
