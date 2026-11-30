import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ClassroomKitty, type KittyMood } from './ClassroomKitty';
import { FemaleKitty } from './FemaleKitty';
import { InteractiveNotebook } from './InteractiveNotebook';

interface TuitionClassroomSceneProps {
  onContinue: () => void;
}

const STORY_LINES = [
  { id: 1, text: 'Two years ago...', emphasis: false },
  { id: 2, text: 'We first met in tuition.', emphasis: false },
  { id: 3, text: 'Back then, you were just someone I knew.', emphasis: false },
  { id: 4, text: 'Neither of us knew that one day...', emphasis: false },
  { id: 5, text: "you'd become my favourite person.", emphasis: true },
];

const DUST_MOTES = [
  { id: 'd1', x: '22%', y: '24%', size: 4, delay: 0.2, duration: 5.2 },
  { id: 'd2', x: '34%', y: '34%', size: 3, delay: 1.1, duration: 6.0 },
  { id: 'd3', x: '46%', y: '28%', size: 5, delay: 0.7, duration: 5.6 },
  { id: 'd4', x: '29%', y: '48%', size: 3.5, delay: 1.9, duration: 6.4 },
  { id: 'd5', x: '56%', y: '42%', size: 4, delay: 0.5, duration: 5.8 },
  { id: 'd6', x: '68%', y: '31%', size: 3, delay: 1.5, duration: 5.4 },
  { id: 'd7', x: '42%', y: '56%', size: 4, delay: 2.3, duration: 6.2 },
];

const FLOATING_PAGES = [
  { id: 'pg1', startX: '-6%', startY: '82%', dx: '34vw', dy: '-105vh', rotate: -18, delay: 0.05 },
  { id: 'pg2', startX: '20%', startY: '88%', dx: '42vw', dy: '-112vh', rotate: 22, delay: 0.16 },
  { id: 'pg3', startX: '56%', startY: '85%', dx: '26vw', dy: '-108vh', rotate: -14, delay: 0.1 },
  { id: 'pg4', startX: '38%', startY: '92%', dx: '-24vw', dy: '-114vh', rotate: 26, delay: 0.25 },
  { id: 'pg5', startX: '74%', startY: '84%', dx: '-32vw', dy: '-110vh', rotate: -24, delay: 0.2 },
];

export function TuitionClassroomScene({ onContinue }: TuitionClassroomSceneProps) {
  const [visibleLineCount, setVisibleLineCount] = useState(0);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const introTimersRef = useRef<number[]>([]);
  const continueTimerRef = useRef<number | null>(null);

  // Gradual story reveal with gentle pauses between lines
  useEffect(() => {
    const delays = prefersReducedMotion
      ? [100, 200, 300, 400, 500]
      : [400, 1650, 3050, 4600, 6200];

    introTimersRef.current = delays.map((ms, index) =>
      window.setTimeout(() => {
        setVisibleLineCount((prev) => Math.max(prev, index + 1));
      }, ms),
    );

    return () => {
      introTimersRef.current.forEach((t) => window.clearTimeout(t));
      introTimersRef.current = [];
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (continueTimerRef.current !== null) {
        window.clearTimeout(continueTimerRef.current);
      }
    };
  }, []);

  const handleOpenNotebook = () => {
    if (notebookOpen || isTransitioningOut) return;
    introTimersRef.current.forEach((t) => window.clearTimeout(t));
    introTimersRef.current = [];
    setNotebookOpen(true);
    // Ensure remaining opening lines are readable once she opens the diary
    setVisibleLineCount(STORY_LINES.length);
  };

  const handleContinueClick = () => {
    if (isTransitioningOut) return;
    setIsTransitioningOut(true);
    continueTimerRef.current = window.setTimeout(
      () => {
        onContinue();
      },
      prefersReducedMotion ? 320 : 1150,
    );
  };

  // Kitty mood responds to story progress and notebook tap
  const kittyMood: KittyMood = notebookOpen
    ? 'surprised'
    : visibleLineCount >= 4
      ? 'shy'
      : 'curious';

  const showNotebookHint = visibleLineCount >= 5 && !notebookOpen;

  return (
    <main className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-5 pt-[max(1.35rem,env(safe-area-inset-top))] pb-[max(1.4rem,env(safe-area-inset-bottom))] select-none sm:px-6">
      {/* Dreamy Warm Cream & Soft Lavender Classroom Backdrop */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        animate={{ opacity: isTransitioningOut ? 0.15 : 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Base warm cream & lavender wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(168deg, #FFF4F0 0%, #F8ECF7 48%, #E6DCF9 100%)',
          }}
        />

        {/* Soft lower classroom floor tint */}
        <div
          className="absolute inset-x-0 bottom-0 h-[34%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(244,184,204,0.08) 0%, rgba(200,184,244,0.22) 100%)',
          }}
        />

        {/* Illustrated Classroom Window (top-left) */}
        <div className="absolute top-[5%] left-[6%] h-32 w-24 opacity-80 sm:h-40 sm:w-28">
          <div
            className="relative h-full w-full overflow-hidden rounded-t-2xl rounded-b-lg border-2"
            style={{
              borderColor: 'rgba(37, 33, 61, 0.14)',
              background:
                'linear-gradient(180deg, #FBE7CE 0%, #FFF4F0 58%, #F4D2DF 100%)',
              boxShadow: '0 0 28px rgba(246, 214, 139, 0.45)',
            }}
          >
            {/* Window panes */}
            <div className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#25213D]/12" />
            <div className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#25213D]/12" />
          </div>
          {/* Window sill */}
          <div className="mx-[-6px] h-2 rounded-full bg-[#E9D8D4] shadow-xs" />
        </div>

        {/* Gentle Chalkboard / Memory Board Silhouette (top-right) */}
        <div
          className="absolute top-[8%] right-[6%] h-20 w-32 rounded-xl border p-2.5 opacity-65 sm:h-24 sm:w-40"
          style={{
            background: 'linear-gradient(155deg, rgba(55,49,86,0.16) 0%, rgba(200,184,244,0.26) 100%)',
            borderColor: 'rgba(37, 33, 61, 0.1)',
          }}
        >
          <div className="flex h-full w-full flex-col justify-between rounded-lg border border-dashed border-[#FFF4F0]/55 p-2">
            <div className="h-[2px] w-12 rounded-full bg-[#FFF4F0]/65" />
            <div className="flex items-center justify-end">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#F4B8CC" opacity="0.8">
                <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Gentle Diagonal Sunlight Beam (pure linear gradient, no CSS blur) */}
        <div
          className="absolute -top-10 left-[4%] h-[78%] w-[82%] origin-top-left -rotate-12"
          style={{
            background:
              'linear-gradient(135deg, rgba(246,214,139,0.34) 0%, rgba(255,244,240,0.18) 42%, transparent 74%)',
          }}
        />
        <div
          className="absolute top-[4%] left-[12%] h-[68%] w-[52%] origin-top-left -rotate-12"
          style={{
            background:
              'linear-gradient(135deg, rgba(246,214,139,0.22) 0%, rgba(244,184,204,0.1) 48%, transparent 76%)',
          }}
        />

        {/* Soft Distant Background Students at Desks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[29%] flex items-end justify-between px-4 opacity-55 sm:px-8"
        >
          {/* Left Background Student */}
          <motion.div
            className="flex flex-col items-center"
            animate={prefersReducedMotion ? undefined : { y: [0, -1.5, 0] }}
            transition={{ duration: 4.8, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
          >
            {/* Student silhouette (head + shoulders + notebook on desk) */}
            <div className="relative -mb-1 flex flex-col items-center">
              <div className="h-6 w-6 rounded-full bg-[#B4A3DF]" />
              <div className="-mt-0.5 h-5 w-10 rounded-t-2xl bg-[#C8B8F4]" />
            </div>
            <div className="h-2.5 w-16 rounded-full bg-[#D8CCF7]" />
            <div className="flex w-12 justify-between">
              <div className="h-7 w-1.5 rounded-b bg-[#25213D]/20" />
              <div className="h-7 w-1.5 rounded-b bg-[#25213D]/20" />
            </div>
          </motion.div>

          {/* Center-Back Quiet Classmate */}
          <motion.div
            className="mb-4 flex flex-col items-center opacity-75"
            animate={prefersReducedMotion ? undefined : { y: [0, -1.2, 0] }}
            transition={{ duration: 5.4, delay: 0.7, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
          >
            <div className="relative -mb-1 flex flex-col items-center">
              <div className="h-5 w-5 rounded-full bg-[#CBBCEB]" />
              <div className="-mt-0.5 h-4 w-8 rounded-t-2xl bg-[#E4B8CE]/85" />
            </div>
            <div className="h-2 w-14 rounded-full bg-[#D8CCF7]" />
            <div className="flex w-10 justify-between">
              <div className="h-5 w-1 rounded-b bg-[#25213D]/18" />
              <div className="h-5 w-1 rounded-b bg-[#25213D]/18" />
            </div>
          </motion.div>

          {/* Right Background Student */}
          <motion.div
            className="flex flex-col items-center"
            animate={prefersReducedMotion ? undefined : { y: [0, -1.5, 0] }}
            transition={{ duration: 5.1, delay: 1.2, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
          >
            <div className="relative -mb-1 flex flex-col items-center">
              <div className="h-6 w-6 rounded-full bg-[#B4A3DF]" />
              <div className="-mt-0.5 h-5 w-10 rounded-t-2xl bg-[#F4B8CC]/80" />
            </div>
            <div className="h-2.5 w-16 rounded-full bg-[#D8CCF7]" />
            <div className="flex w-12 justify-between">
              <div className="h-7 w-1.5 rounded-b bg-[#25213D]/20" />
              <div className="h-7 w-1.5 rounded-b bg-[#25213D]/20" />
            </div>
          </motion.div>
        </div>

        {/* Tiny Floating Sunlit Dust Particles (GPU CSS keyframes) */}
        {DUST_MOTES.map((mote) => (
          <span
            key={mote.id}
            className="anim-gpu-twinkle absolute rounded-full"
            style={{
              left: mote.x,
              top: mote.y,
              width: mote.size,
              height: mote.size,
              backgroundColor: '#F6D68B',
              animationDuration: `${mote.duration}s`,
              animationDelay: `${mote.delay}s`,
            }}
          />
        ))}
      </motion.div>

      {/* Main Mobile-First Classroom Content */}
      <motion.div
        className="relative z-10 flex w-full max-w-[420px] flex-1 flex-col items-center justify-between py-2"
        animate={{
          opacity: isTransitioningOut ? 0 : 1,
          y: isTransitioningOut ? -10 : 0,
        }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top Story Area */}
        <div className="flex w-full flex-col items-center pt-2 text-center">
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-sans text-[12px] font-medium tracking-[0.08em] text-[#25213D]/75"
          >
            Chapter 1 · Where It All Began
          </motion.p>

          <div className="mt-4 flex min-h-[170px] w-full flex-col items-center justify-start space-y-1.5 px-1 sm:min-h-[188px] sm:space-y-2">
            {STORY_LINES.map((line, idx) => {
              const isVisible = idx < visibleLineCount;
              return (
                <motion.p
                  key={line.id}
                  initial={false}
                  animate={{
                    opacity: isVisible ? 1 : 0,
                    y: isVisible ? 0 : 8,
                  }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className={
                    line.emphasis
                      ? 'pt-0.5 font-serif text-[1.45rem] leading-snug font-semibold italic text-[#D96B87] sm:text-[1.6rem]'
                      : 'font-sans text-[14.5px] leading-snug font-medium text-[#25213D]/90 sm:text-[15.5px]'
                  }
                  style={{ textWrap: 'balance' }}
                >
                  {line.text}
                </motion.p>
              );
            })}

            {/* Post-tap secret diary line */}
            <AnimatePresence>
              {notebookOpen && (
                <motion.p
                  key="diary-reveal-line"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.85,
                    delay: prefersReducedMotion ? 0.1 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pt-2 font-serif text-[1.25rem] leading-snug font-semibold text-[#25213D] sm:text-[1.35rem]"
                  style={{ textWrap: 'balance' }}
                >
                  Little did we know... this was only the beginning.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Middle Visual Vignette: Both Kitties Sitting at Desk + Interactive Diary */}
        <div className="relative flex w-full flex-col items-center justify-end pb-2">
          <div className="relative flex w-full max-w-[336px] flex-col items-center">
            {/* Both Kitties seated behind the tuition desk */}
            <div className="relative z-10 -mb-5 flex w-full items-end justify-center gap-3 px-2 sm:gap-5">
              <ClassroomKitty mood={kittyMood} />
              <FemaleKitty mood={kittyMood} />
            </div>

            {/* Classroom Desk Surface + Stacked Books + Tappable Diary */}
            <div className="relative z-20 flex w-full flex-col items-center">
              {/* Items resting on top of the desk */}
              <div className="relative z-30 -mb-2 flex w-full items-end justify-between px-5 sm:px-6">
                {/* Small pastel book stack on left edge */}
                <div aria-hidden="true" className="mb-1 flex flex-col items-start">
                  <div className="h-2.5 w-13 rounded-sm bg-[#F4B8CC] shadow-xs" />
                  <div className="mt-0.5 h-3 w-15 rounded-sm bg-[#C8B8F4] shadow-xs" />
                </div>

                {/* Interactive School Diary right between the two kitties */}
                <InteractiveNotebook
                  isOpen={notebookOpen}
                  showPromptHint={showNotebookHint}
                  onOpen={handleOpenNotebook}
                />

                {/* Small pencil cup / eraser accent on right edge for balance */}
                <div aria-hidden="true" className="mb-1 flex items-end gap-1 opacity-85">
                  <div className="h-5 w-1.5 rotate-6 rounded-t-full bg-[#F6D68B]" />
                  <div className="h-4 w-3.5 rounded-sm bg-[#FFF4F0] shadow-xs ring-1 ring-[#25213D]/10" />
                </div>
              </div>

              {/* Warm illustrated wooden desk top */}
              <div
                className="relative z-20 h-5 w-full rounded-2xl border shadow-md"
                style={{
                  background:
                    'linear-gradient(180deg, #F6DFC9 0%, #E7C3A8 100%)',
                  borderColor: 'rgba(37, 33, 61, 0.14)',
                }}
              />
              {/* Desk drawer apron & legs */}
              <div
                className="relative z-10 h-6 w-[88%] rounded-b-xl border-x border-b"
                style={{
                  background:
                    'linear-gradient(180deg, #DDB396 0%, #CFA284 100%)',
                  borderColor: 'rgba(37, 33, 61, 0.12)',
                }}
              />
              <div className="flex w-[80%] justify-between px-2">
                <div className="h-9 w-2.5 rounded-b-md bg-[#BA8E72]/75" />
                <div className="h-9 w-2.5 rounded-b-md bg-[#BA8E72]/75" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Thumb-Zone Continue CTA */}
      <div className="relative z-20 flex min-h-[64px] w-full max-w-[420px] items-center justify-center">
        <AnimatePresence>
          {notebookOpen && !isTransitioningOut && (
            <motion.div
              key="continue-story-wrap"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0.05 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex w-full justify-center"
            >
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="anim-gpu-pulse pointer-events-none absolute inset-x-8 -inset-y-3 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(244,184,204,0.58) 0%, rgba(200,184,244,0.32) 55%, transparent 76%)',
                  }}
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
                    '0 10px 26px -6px rgba(217, 107, 135, 0.5), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                }}
              >
                <span className="whitespace-nowrap">Continue our story ♡</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Notebook Pages Transition Overlay */}
      {isTransitioningOut && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {FLOATING_PAGES.map((page) => (
            <motion.div
              key={page.id}
              style={{
                left: page.startX,
                top: page.startY,
                background: 'linear-gradient(160deg, #FFFDFB 0%, #FFF4F0 100%)',
                borderColor: 'rgba(200, 184, 244, 0.65)',
              }}
              initial={{
                x: 0,
                y: 0,
                opacity: 0,
                rotate: page.rotate,
                scale: 0.85,
              }}
              animate={{
                x: page.dx,
                y: page.dy,
                opacity: [0, 0.95, 0.9, 0],
                rotate: page.rotate + 24,
                scale: [0.85, 1.05, 0.95],
              }}
              transition={{
                duration: 1.15,
                delay: page.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute flex h-24 w-18 flex-col justify-between rounded-lg border p-2.5 shadow-md"
            >
              <div className="space-y-1.5">
                <div className="h-[1.5px] w-full rounded-full bg-[#C8B8F4]/55" />
                <div className="h-[1.5px] w-4/5 rounded-full bg-[#C8B8F4]/45" />
                <div className="h-[1.5px] w-full rounded-full bg-[#C8B8F4]/40" />
                <div className="h-[1.5px] w-3/5 rounded-full bg-[#C8B8F4]/35" />
              </div>
              <div className="flex justify-end">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="#D96B87" opacity="0.75">
                  <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
