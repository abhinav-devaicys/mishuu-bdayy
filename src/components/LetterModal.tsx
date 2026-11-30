import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface ActiveLetterView {
  id: string;
  title: string;
  salutation: string;
  message: string;
  signOff: string;
  isFinal?: boolean;
}

interface LetterModalProps {
  letter: ActiveLetterView | null;
  onClose: () => void;
}

export function LetterModal({ letter, onClose }: LetterModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!letter) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [letter]);

  return (
    <AnimatePresence>
      {letter && (
        <motion.div
          key="letter-reader-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={letter.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#25213D]/72 px-5 py-6 select-none"
          onClick={onClose}
        >
          <div
            className="relative flex w-full max-w-[346px] flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Easy-to-tap Close Button */}
            <div className="mb-3 flex w-full items-center justify-between">
              <span className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#FFF4F0]/90">
                {letter.isFinal ? 'ONE LAST LITTLE THING' : 'JUST FOR YOU ♡'}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close letter"
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#FFF4F0]/45 bg-[#FFF4F0]/95 text-[#25213D] shadow-md transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6D68B]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M18 6L6 18" />
                  <path d="M6 6L18 18" />
                </svg>
              </button>
            </div>

            {/* Handwritten-style Letter Sliding Smoothly Out */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 42, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.95 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 w-full rounded-2xl border border-[#FFF4F0] px-6 py-6 shadow-[0_22px_44px_-12px_rgba(24,18,42,0.38)]"
              style={{
                background: 'linear-gradient(178deg, #FFFDFB 0%, #FFF3F7 100%)',
                backgroundImage:
                  'repeating-linear-gradient(180deg, transparent, transparent 29px, rgba(217, 107, 135, 0.08) 30px)',
              }}
            >
              {/* Pastel Washi Tape Accent */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-1 rounded-xs bg-[#F4B8CC]/80 shadow-2xs"
              />

              <p className="font-sans text-[11px] font-semibold tracking-[0.06em] text-[#B84B69]">
                {letter.title}
              </p>

              <p className="mt-3 font-serif text-[1.15rem] font-semibold italic text-[#D96B87]">
                {letter.salutation}
              </p>

              <p
                className={`mt-2.5 font-serif leading-relaxed text-[#25213D] ${
                  letter.isFinal
                    ? 'text-[1.34rem] font-semibold italic'
                    : 'text-[1.14rem] font-medium'
                }`}
                style={{ textWrap: 'balance' }}
              >
                {letter.message}
              </p>

              <p className="mt-5 text-right font-serif text-[1.06rem] font-semibold italic text-[#25213D]/80">
                {letter.signOff}
              </p>
            </motion.div>

            {/* Open Envelope Pocket Underneath */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.35 }}
              className="relative z-10 -mt-3 flex h-11 w-[88%] items-center justify-center rounded-b-2xl border-x border-b shadow-md"
              style={{
                background: letter.isFinal
                  ? 'linear-gradient(180deg, #FBE2EC 0%, #F4B8CC 100%)'
                  : 'linear-gradient(180deg, #FBEFF4 0%, #EBDDFB 100%)',
                borderColor: 'rgba(255, 244, 240, 0.85)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#D96B87" fillOpacity="0.72">
                <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
              </svg>
            </motion.div>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#FFF4F0]/45 bg-[#FFF4F0]/90 px-6 py-2 font-sans text-xs font-semibold text-[#25213D] shadow-sm transition-transform active:scale-96 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6D68B]"
            >
              <span className="whitespace-nowrap">Return to letters</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
