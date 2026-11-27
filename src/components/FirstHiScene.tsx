import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FirstHiKitty } from './FirstHiKitty';
import femaleKittyImg from '../../images (2).jpg';

interface FirstHiSceneProps {
  onContinue: () => void;
}

const NIGHT_STARS = [
  { id: 's1', x: '12%', y: '10%', size: 9, delay: 0.2, duration: 4.0, color: '#F6D68B' },
  { id: 's2', x: '84%', y: '12%', size: 11, delay: 0.9, duration: 4.4, color: '#FFF4F0' },
  { id: 's3', x: '22%', y: '24%', size: 7, delay: 1.5, duration: 3.6, color: '#C8B8F4' },
  { id: 's4', x: '76%', y: '28%', size: 8, delay: 0.5, duration: 4.6, color: '#F4B8CC' },
  { id: 's5', x: '10%', y: '56%', size: 8, delay: 1.2, duration: 4.2, color: '#C8B8F4' },
  { id: 's6', x: '89%', y: '58%', size: 9, delay: 0.4, duration: 3.9, color: '#F6D68B' },
  { id: 's7', x: '16%', y: '80%', size: 7, delay: 1.8, duration: 4.5, color: '#F4B8CC' },
  { id: 's8', x: '82%', y: '82%', size: 8, delay: 1.0, duration: 4.1, color: '#FFF4F0' },
];

const NIGHT_HEARTS = [
  { id: 'nh1', x: '15%', y: '38%', size: 12, delay: 0.3, duration: 6.2, color: '#F4B8CC' },
  { id: 'nh2', x: '84%', y: '41%', size: 11, delay: 1.4, duration: 6.8, color: '#C8B8F4' },
  { id: 'nh3', x: '24%', y: '72%', size: 10, delay: 0.9, duration: 6.5, color: '#D96B87' },
];

const TRANSITION_BUBBLES = [
  { id: 'tb1', left: '12%', top: '80%', dx: '12vw', dy: '-95vh', delay: 0.04, kind: 'bubble' as const },
  { id: 'tb2', left: '64%', top: '84%', dx: '-10vw', dy: '-98vh', delay: 0.14, kind: 'heart' as const },
  { id: 'tb3', left: '36%', top: '88%', dx: '8vw', dy: '-102vh', delay: 0.09, kind: 'bubble' as const },
  { id: 'tb4', left: '78%', top: '78%', dx: '-14vw', dy: '-96vh', delay: 0.2, kind: 'heart' as const },
  { id: 'tb5', left: '22%', top: '90%', dx: '16vw', dy: '-105vh', delay: 0.18, kind: 'heart' as const },
  { id: 'tb6', left: '52%', top: '86%', dx: '-6vw', dy: '-100vh', delay: 0.26, kind: 'bubble' as const },
];

type MessagePhase = 'idle' | 'typing' | 'revealed';

export function FirstHiScene({ onContinue }: FirstHiSceneProps) {
  const [preStep, setPreStep] = useState(0);
  const [messagePhase, setMessagePhase] = useState<MessagePhase>('idle');
  const [postStep, setPostStep] = useState(0);
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Pre-tap gradual story reveal with special pause after "Hi"
  useEffect(() => {
    const delays = prefersReducedMotion
      ? [100, 220, 340, 460, 700, 860]
      : [400, 1600, 2850, 3850, 5600, 7100];

    const ids = delays.map((ms, idx) =>
      window.setTimeout(() => {
        setPreStep(idx + 1);
      }, ms),
    );

    return () => {
      ids.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  const handleTapMessage = () => {
    if (messagePhase !== 'idle' || isTransitioningOut) return;

    setMessagePhase('typing');

    const typingDelay = prefersReducedMotion ? 220 : 1150;
    const tReveal = window.setTimeout(() => {
      setMessagePhase('revealed');

      // Reveal emotional continuation lines cleanly after message lands
      const postDelays = prefersReducedMotion
        ? [150, 300, 450, 620]
        : [700, 2000, 3400, 4900];

      postDelays.forEach((ms, idx) => {
        const id = window.setTimeout(() => {
          setPostStep(idx + 1);
        }, ms);
        timersRef.current.push(id);
      });
    }, typingDelay);

    timersRef.current.push(tReveal);
  };

  const handleContinueClick = () => {
    if (isTransitioningOut) return;
    setIsTransitioningOut(true);

    const t = window.setTimeout(
      () => {
        onContinue();
      },
      prefersReducedMotion ? 320 : 1150,
    );
    timersRef.current.push(t);
  };

  const isInteracted = messagePhase !== 'idle';
  const showTapCue = preStep >= 4 && messagePhase === 'idle';
  const showContinueButton = postStep >= 4 && !isTransitioningOut;

  return (
    <main className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] select-none">
      {/* Cozy Nighttime Atmosphere: Midnight Violet softened with Cream, Blush & Dream Lavender */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 34%, #372D5A 0%, #25213D 56%, #1B172F 100%)',
          }}
        />

        {/* Dream Lavender & Blush Pink soft night glow */}
        <div
          className="absolute top-[18%] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(200,184,244,0.22) 0%, rgba(244,184,204,0.16) 48%, transparent 76%)',
          }}
        />

        {/* Warm Birthday Cream halo behind the floating phone */}
        <motion.div
          className="absolute top-[46%] left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          animate={
            prefersReducedMotion
              ? { opacity: 0.45 }
              : { opacity: [0.35, 0.55, 0.35], scale: [0.96, 1.04, 0.96] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(circle, rgba(255,244,240,0.24) 0%, rgba(244,184,204,0.2) 50%, transparent 78%)',
          }}
        />

        {/* Tiny twinkling stars */}
        {NIGHT_STARS.map((star) => (
          <motion.div
            key={star.id}
            className="absolute"
            style={{ left: star.x, top: star.y }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.65 }
                : { opacity: [0.25, 0.9, 0.3], y: [0, -5, 0], scale: [0.9, 1.1, 0.9] }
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
                fillOpacity="0.82"
              />
            </svg>
          </motion.div>
        ))}

        {/* Gentle floating hearts */}
        {NIGHT_HEARTS.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute"
            style={{ left: heart.x, top: heart.y }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.35 }
                : { opacity: [0.18, 0.46, 0.18], y: [0, -9, 0], rotate: [-5, 5, -5] }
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

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex w-full max-w-[420px] flex-1 flex-col items-center justify-between py-2"
        animate={{
          opacity: isTransitioningOut ? 0 : 1,
          y: isTransitioningOut ? -10 : 0,
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top Story Reveal Area */}
        <div className="flex w-full flex-col items-center pt-1 text-center">
          <p className="font-sans text-[12px] font-medium tracking-[0.08em] text-[#C8B8F4]/75">
            Chapter 2 · The First “Hi”
          </p>

          <div className="mt-3 flex min-h-[168px] w-full flex-col items-center justify-start px-2 sm:min-h-[182px]">
            <AnimatePresence mode="wait">
              {!isInteracted ? (
                <motion.div
                  key="pre-tap-story"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-col items-center space-y-1.5"
                >
                  <motion.p
                    initial={false}
                    animate={{ opacity: preStep >= 1 ? 1 : 0, y: preStep >= 1 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="font-sans text-[14.5px] font-medium text-[#FFF4F0]/90 sm:text-[15.5px]"
                  >
                    Then one day…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: preStep >= 2 ? 1 : 0, y: preStep >= 2 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="font-sans text-[14.5px] font-medium text-[#FFF4F0]/90 sm:text-[15.5px]"
                  >
                    A little message appeared.
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: preStep >= 3 ? 1 : 0, y: preStep >= 3 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="font-sans text-[14.5px] font-medium text-[#FFF4F0]/90 sm:text-[15.5px]"
                  >
                    Just a simple…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{
                      opacity: preStep >= 4 ? 1 : 0,
                      scale: preStep >= 4 ? 1 : 0.92,
                      y: preStep >= 4 ? 0 : 6,
                    }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className="py-0.5 font-serif text-[2rem] leading-none font-semibold text-[#F6D68B] drop-shadow-[0_2px_14px_rgba(246,214,139,0.35)] sm:text-[2.2rem]"
                  >
                    ‘Hi’
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: preStep >= 5 ? 1 : 0, y: preStep >= 5 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="font-sans text-[14px] font-medium text-[#F4B8CC] sm:text-[15px]"
                  >
                    Such a tiny word…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: preStep >= 6 ? 1 : 0, y: preStep >= 6 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="max-w-[290px] font-sans text-[14px] leading-snug font-medium text-[#FFF4F0]/88 sm:text-[15px]"
                    style={{ textWrap: 'balance' }}
                  >
                    But somehow, it opened a whole new chapter.
                  </motion.p>
                </motion.div>
              ) : (
                <motion.div
                  key="post-tap-story"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center space-y-1.5"
                >
                  <motion.p
                    initial={false}
                    animate={{ opacity: postStep >= 1 ? 1 : 0, y: postStep >= 1 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="font-sans text-[14.5px] font-medium text-[#FFF4F0]/90 sm:text-[15.5px]"
                  >
                    Neither of us knew…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: postStep >= 2 ? 1 : 0, y: postStep >= 2 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="font-sans text-[14.5px] font-medium text-[#FFF4F0]/90 sm:text-[15.5px]"
                  >
                    That this little conversation…
                  </motion.p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: postStep >= 3 ? 1 : 0, y: postStep >= 3 ? 0 : 6 }}
                    transition={{ duration: 0.65 }}
                    className="max-w-[300px] font-sans text-[14.5px] leading-snug font-medium text-[#F4B8CC] sm:text-[15.5px]"
                    style={{ textWrap: 'balance' }}
                  >
                    Would become one of my favourite stories.
                  </motion.p>

                  {/* Handwritten-style keepsake note */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: postStep >= 4 ? 1 : 0,
                      y: postStep >= 4 ? 0 : 8,
                      scale: postStep >= 4 ? 1 : 0.96,
                    }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className="pt-2"
                  >
                    <div
                      className="inline-block -rotate-1 rounded-xl border px-4 py-2 shadow-md"
                      style={{
                        background:
                          'linear-gradient(155deg, rgba(255,244,240,0.96) 0%, rgba(244,184,204,0.22) 100%)',
                        borderColor: 'rgba(244, 184, 204, 0.45)',
                      }}
                    >
                      <p className="font-serif text-[1.18rem] leading-snug font-semibold italic text-[#25213D] sm:text-[1.28rem]">
                        “And I’m so glad I sent that Hi. ♡”
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center Interactive Storybook Phone + Shy Kitty Companion */}
        <div className="relative flex w-full max-w-[340px] flex-1 items-center justify-center">
          {/* Storybook Phone */}
          <motion.div
            className="relative z-10 flex items-center justify-center"
            initial={false}
            animate={{
              x: messagePhase === 'revealed' ? -52 : 0,
            }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Gentle float */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -6, 0] }
              }
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Soft outer storybook glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[38px] blur-xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(244,184,204,0.42) 0%, rgba(200,184,244,0.28) 55%, transparent 80%)',
                }}
              />

              {/* Cute Instagram-style Storybook DM Phone Shell */}
              <div
                className="relative flex h-[234px] w-[192px] flex-col justify-between overflow-hidden rounded-[30px] border-2 px-3 pt-2.5 pb-2.5 shadow-xl sm:h-[250px] sm:w-[204px]"
                style={{
                  background:
                    'linear-gradient(170deg, #FFF9F7 0%, #FFF2F6 60%, #F4EEFD 100%)',
                  borderColor: 'rgba(244, 184, 204, 0.85)',
                  boxShadow:
                    '0 18px 36px -12px rgba(18, 14, 32, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
                }}
              >
                {/* IG DM Top Header */}
                <div className="flex items-center justify-between border-b border-[#25213D]/8 pb-2">
                  <div className="flex items-center gap-1.5">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#25213D"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="opacity-65"
                      aria-hidden="true"
                    >
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                    <img
                      src={femaleKittyImg}
                      alt="Mishuu avatar"
                      referrerPolicy="no-referrer"
                      className="h-6 w-6 rounded-full border border-[#F4B8CC] object-cover"
                    />
                    <div className="flex flex-col text-left leading-none">
                      <span className="font-sans text-[11px] font-semibold text-[#25213D]">
                        Mishuu ♡
                      </span>
                      <span className="mt-0.5 font-sans text-[8.5px] font-medium text-[#25213D]/45">
                        Direct Message
                      </span>
                    </div>
                  </div>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D96B87"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                  </svg>
                </div>

                {/* Chat Messages Area (Outgoing from Me on the right) */}
                <div className="relative flex flex-1 flex-col justify-end gap-1.5 py-2">
                  <span className="mb-auto pt-1 text-center font-sans text-[8.5px] font-medium tracking-wide text-[#25213D]/38">
                    That night
                  </span>

                  {/* Tiny heart popping out when second message reveals */}
                  {messagePhase === 'revealed' && !prefersReducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0, y: 8, scale: 0.4 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        y: [4, -26, -38, -48],
                        x: [0, 6, -4, 3],
                        scale: [0.4, 1.25, 1.05, 0.85],
                      }}
                      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute right-5 bottom-10 z-30"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="#D96B87">
                        <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                      </svg>
                    </motion.div>
                  )}

                  {/* Outgoing Bubble 1: Me sending "Hi" (Tappable before open) */}
                  <div className="flex flex-col items-end">
                    <motion.button
                      type="button"
                      onClick={handleTapMessage}
                      disabled={messagePhase !== 'idle'}
                      aria-label={
                        messagePhase === 'idle'
                          ? 'Tap the Hi message bubble'
                          : 'Sent message: Hi'
                      }
                      animate={
                        messagePhase === 'idle'
                          ? prefersReducedMotion
                            ? { scale: 1 }
                            : { scale: [1, 1.05, 1] }
                          : { scale: 1 }
                      }
                      transition={{
                        duration: 2.3,
                        repeat: messagePhase === 'idle' && !prefersReducedMotion ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                      whileTap={messagePhase === 'idle' ? { scale: 0.94 } : undefined}
                      className="relative inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[18px] rounded-br-[5px] px-4 py-1.5 text-right shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B87] disabled:cursor-default"
                      style={{
                        background:
                          'linear-gradient(135deg, #9C83EE 0%, #D96B87 100%)',
                        boxShadow:
                          messagePhase === 'idle'
                            ? '0 6px 18px -4px rgba(217, 107, 135, 0.55)'
                            : '0 3px 10px -4px rgba(156, 131, 238, 0.4)',
                      }}
                    >
                      <span className="font-sans text-[13px] font-semibold text-[#FFF4F0]">
                        Hi
                      </span>
                    </motion.button>

                    {/* Soft tap cue beneath Hi before tap */}
                    {messagePhase === 'idle' && (
                      <motion.span
                        initial={false}
                        animate={{
                          opacity: showTapCue ? 0.9 : 0,
                          y: showTapCue ? 0 : 4,
                        }}
                        transition={{ duration: 0.45 }}
                        className="pointer-events-none mt-1.5 pr-1 font-sans text-[10px] font-medium tracking-wide text-[#D96B87]"
                      >
                        Tap the message
                      </motion.span>
                    )}
                  </div>

                  {/* Outgoing Bubble 2: Typing -> "Do you remember me?" */}
                  <AnimatePresence>
                    {messagePhase !== 'idle' && (
                      <motion.div
                        key="ig-followup-bubble"
                        initial={{ opacity: 0, y: 8, scale: 0.88 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="relative flex flex-col items-end"
                      >
                        <div
                          className="relative max-w-[144px] rounded-[18px] rounded-br-[5px] px-3 py-2 text-left shadow-sm"
                          style={{
                            background:
                              'linear-gradient(135deg, #B388EB 0%, #D96B87 100%)',
                            boxShadow: '0 6px 16px -6px rgba(217, 107, 135, 0.45)',
                          }}
                        >
                          {messagePhase === 'typing' ? (
                            <div className="flex items-center gap-1 px-1 py-0.5" aria-label="Typing">
                              {[0, 0.16, 0.32].map((d, idx) => (
                                <motion.span
                                  key={idx}
                                  className="h-1.5 w-1.5 rounded-full bg-[#FFF4F0]"
                                  animate={
                                    prefersReducedMotion
                                      ? { opacity: 0.8 }
                                      : { y: [0, -3.5, 0], opacity: [0.55, 1, 0.55] }
                                  }
                                  transition={{
                                    duration: 0.65,
                                    delay: d,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  }}
                                />
                              ))}
                            </div>
                          ) : (
                            <motion.span
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.35 }}
                              className="block font-sans text-[11.5px] leading-snug font-medium text-[#FFF4F0]"
                            >
                              Do you remember me?
                            </motion.span>
                          )}

                          {/* Tiny IG-style heart reaction on the corner of the bubble */}
                          {messagePhase === 'revealed' && (
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 0.3, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                              className="absolute -bottom-2 -left-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#FFF4F0] shadow-xs"
                            >
                              <svg width="9" height="9" viewBox="0 0 24 24" fill="#D96B87">
                                <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                              </svg>
                            </motion.div>
                          )}
                        </div>

                        {messagePhase === 'revealed' && (
                          <span className="mt-1.5 pr-1 font-sans text-[8.5px] font-medium text-[#25213D]/42">
                            Seen ♡
                          </span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* IG DM Bottom Composer Bar */}
                <div className="flex items-center justify-between rounded-full border border-[#25213D]/10 bg-[#FFF4F0]/90 px-2 py-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="flex h-4 w-4 items-center justify-center rounded-full"
                      style={{
                        background: 'linear-gradient(135deg, #9C83EE 0%, #D96B87 100%)',
                      }}
                    >
                      <svg
                        width="8"
                        height="8"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FFF4F0"
                        strokeWidth="2.4"
                      >
                        <circle cx="12" cy="13" r="4" />
                        <path d="M5 7h2l2-3h6l2 3h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" />
                      </svg>
                    </span>
                    <span className="font-sans text-[9.5px] text-[#25213D]/42">
                      Message…
                    </span>
                  </div>
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#D96B87"
                    strokeWidth="2"
                    className="opacity-70"
                    aria-hidden="true"
                  >
                    <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Shy Male Kitty appearing beside the phone after tap */}
          <div className="pointer-events-none absolute right-0 bottom-3 z-20 sm:right-2">
            <FirstHiKitty visible={messagePhase === 'revealed'} />
          </div>
        </div>
      </motion.div>

      {/* Bottom Thumb-Zone Navigation CTA */}
      <div className="relative z-20 flex min-h-[64px] w-full max-w-[420px] items-center justify-center">
        <AnimatePresence>
          {showContinueButton && (
            <motion.div
              key="keep-going-wrap"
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
                      'radial-gradient(circle, rgba(244,184,204,0.65) 0%, rgba(200,184,244,0.35) 60%, transparent 80%)',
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
                className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-8 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6D68B]"
                style={{
                  background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                  boxShadow:
                    '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                }}
              >
                <span className="whitespace-nowrap">Keep going, my love ♡</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Transition Out: Floating Message Bubbles & Tiny Hearts */}
      {isTransitioningOut && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {TRANSITION_BUBBLES.map((item) => (
            <motion.div
              key={item.id}
              style={{ left: item.left, top: item.top }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.7 }}
              animate={{
                x: item.dx,
                y: item.dy,
                opacity: [0, 0.95, 0.85, 0],
                scale: [0.75, 1.08, 0.9],
              }}
              transition={{
                duration: 1.15,
                delay: item.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute"
            >
              {item.kind === 'bubble' ? (
                <div
                  className="flex items-center justify-center rounded-2xl rounded-bl-sm border px-3.5 py-2 shadow-md"
                  style={{
                    background: 'linear-gradient(135deg, #F4B8CC 0%, #C8B8F4 100%)',
                    borderColor: 'rgba(255, 244, 240, 0.75)',
                  }}
                >
                  <span className="font-serif text-sm font-semibold italic text-[#FFF4F0]">
                    Hi ♡
                  </span>
                </div>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#F4B8CC">
                  <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                </svg>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
