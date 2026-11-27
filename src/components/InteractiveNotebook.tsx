import { motion, useReducedMotion } from 'motion/react';

interface InteractiveNotebookProps {
  isOpen: boolean;
  showPromptHint: boolean;
  onOpen: () => void;
}

export function InteractiveNotebook({
  isOpen,
  showPromptHint,
  onOpen,
}: InteractiveNotebookProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex flex-col items-center">
      {/* Subtle tap hint above the notebook once opening lines finish */}
      <motion.span
        initial={false}
        animate={{
          opacity: showPromptHint && !isOpen ? 1 : 0,
          y: showPromptHint && !isOpen ? 0 : 4,
        }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none mb-1.5 font-sans text-[11px] font-medium tracking-wide text-[#D96B87]"
      >
        Tap the diary
      </motion.span>

      <motion.button
        type="button"
        onClick={onOpen}
        disabled={isOpen}
        aria-label={isOpen ? 'Opened school diary' : 'Tap to open school diary'}
        className="group relative flex min-h-[68px] min-w-[96px] cursor-pointer items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87] disabled:cursor-default"
        style={{ perspective: '700px' }}
        animate={
          !isOpen && showPromptHint && !prefersReducedMotion
            ? {
                y: [0, -3, 0],
                rotate: [0, -2, 2, 0],
              }
            : { y: 0, rotate: 0 }
        }
        transition={{
          duration: 2.6,
          repeat: !isOpen && showPromptHint && !prefersReducedMotion ? Infinity : 0,
          ease: 'easeInOut',
        }}
        whileTap={!isOpen ? { scale: 0.95 } : undefined}
      >
        {/* Warm invitation glow before opening */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-2xl blur-lg"
          animate={{
            opacity: isOpen ? 0.55 : showPromptHint ? 0.75 : 0.25,
            scale: isOpen ? 1.15 : 1,
          }}
          transition={{ duration: 0.6 }}
          style={{
            background:
              'radial-gradient(circle, rgba(246,214,139,0.55) 0%, rgba(244,184,204,0.45) 60%, transparent 80%)',
          }}
        />

        {/* Notebook / School Diary Container */}
        <div className="relative h-[58px] w-[82px] sm:h-[64px] sm:w-[92px]">
          {/* Inside Spread (Right page + Left base page revealed as cover opens) */}
          <div
            className="absolute inset-0 flex overflow-hidden rounded-lg border shadow-md"
            style={{
              background: '#FFFDF9',
              borderColor: 'rgba(37, 33, 61, 0.16)',
            }}
          >
            {/* Left inner page */}
            <div className="flex flex-1 flex-col justify-center gap-1.5 border-r border-[#C8B8F4]/40 px-2 py-2">
              <span className="h-[1.5px] w-full rounded-full bg-[#C8B8F4]/55" />
              <span className="h-[1.5px] w-4/5 rounded-full bg-[#C8B8F4]/45" />
              <span className="h-[1.5px] w-3/4 rounded-full bg-[#C8B8F4]/35" />
            </div>
            {/* Right inner page */}
            <div className="flex flex-1 flex-col justify-center gap-1.5 px-2 py-2">
              <span className="h-[1.5px] w-full rounded-full bg-[#C8B8F4]/55" />
              <span className="h-[1.5px] w-3/4 rounded-full bg-[#C8B8F4]/45" />
              <span className="h-[1.5px] w-5/6 rounded-full bg-[#C8B8F4]/35" />
            </div>
          </div>

          {/* Front Cover that swings open smoothly */}
          <motion.div
            className="absolute inset-0 flex origin-left flex-col items-center justify-center rounded-lg border shadow-sm"
            style={{
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
              background: 'linear-gradient(145deg, #F4B8CC 0%, #E79AB5 100%)',
              borderColor: 'rgba(217, 107, 135, 0.35)',
            }}
            initial={false}
            animate={{
              rotateY: isOpen ? -155 : 0,
              opacity: isOpen ? 0.18 : 1,
            }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Spine binding detail */}
            <div className="absolute top-1 bottom-1 left-1.5 w-[2px] rounded-full bg-[#FFF4F0]/55" />
            {/* Tiny label plate on cover */}
            <div className="rounded bg-[#FFF4F0]/90 px-2 py-0.5 text-[8px] font-semibold tracking-wider text-[#25213D]">
              DIARY
            </div>
          </motion.div>

          {/* Tiny heart blooming between the open pages */}
          {isOpen && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.3, y: 8 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, y: -4 }
                  : {
                      opacity: [0, 1, 1],
                      scale: [0.3, 1.2, 1],
                      y: [8, -10, -6],
                    }
              }
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="#D96B87"
                className="drop-shadow-[0_4px_10px_rgba(217,107,135,0.45)]"
              >
                <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
              </svg>
            </motion.div>
          )}
        </div>
      </motion.button>
    </div>
  );
}
