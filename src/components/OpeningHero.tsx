import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { AmbientSky, type SceneStage } from './AmbientSky';
import { FireworksCanvas } from './FireworksCanvas';
import { KittyCharacter } from './KittyCharacter';
import { MagicEnvelope } from './MagicEnvelope';

interface OpeningHeroProps {
  onContinue?: () => void;
}

export function OpeningHero({ onContinue }: OpeningHeroProps) {
  const [stage, setStage] = useState<SceneStage>('idle');
  const timerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, []);

  // After birthday fireworks settle, gently transition into Chapter 1
  useEffect(() => {
    if (stage !== 'revealed' || !onContinue) return;

    settleTimerRef.current = window.setTimeout(
      () => {
        onContinue();
      },
      prefersReducedMotion ? 2600 : 6200,
    );

    return () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
    };
  }, [stage, onContinue, prefersReducedMotion]);

  const handleOpenSurprise = () => {
    if (stage !== 'idle') return;
    setStage('opening');
    timerRef.current = window.setTimeout(
      () => {
        setStage('revealed');
      },
      prefersReducedMotion ? 300 : 880,
    );
  };

  const handleReplay = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    setStage('idle');
  };

  const isIdle = stage === 'idle';
  const isRevealed = stage === 'revealed';

  return (
    <main className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.75rem,env(safe-area-inset-bottom))] select-none">
      {/* Dreamy Sky + Twinkling Stars + Subtle Hearts */}
      <AmbientSky stage={stage} />

      {/* Controlled-Intensity Fireworks in Midnight Violet Sky */}
      <FireworksCanvas active={isRevealed} />

      {/* Main Mobile-First Stage */}
      <div className="relative z-10 flex w-full max-w-[420px] flex-1 flex-col items-center justify-center">
        {/* Visual Character + Envelope Group */}
        <div className="relative flex flex-col items-center justify-center">
          {/* Shy Kitty holding his flower */}
          <motion.div
            className="relative z-10"
            initial={false}
            animate={{
              y: isRevealed ? 42 : 0,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <KittyCharacter stage={stage} />
          </motion.div>

          {/* Magical Birthday Envelope below kitty before & during opening */}
          <div
            className={`relative z-20 -mt-3 ${isRevealed ? 'pointer-events-none' : ''}`}
          >
            <MagicEnvelope stage={stage} onTap={handleOpenSurprise} />
          </div>
        </div>

        {/* Pre-tap Romantic Copy OR Post-tap Birthday Reveal */}
        <div className="relative mt-6 flex min-h-[126px] w-full flex-col items-center justify-start text-center sm:mt-8">
          <AnimatePresence mode="wait">
            {isIdle && (
              <motion.div
                key="pre-open-message"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <h1
                  className="font-serif text-[2rem] leading-[1.18] font-semibold tracking-[-0.01em] text-[#25213D] sm:text-[2.25rem]"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="block italic text-[#D96B87]">Mishuu…</span>
                  <span className="mt-1 block">I made a little world for you ♡</span>
                </h1>
              </motion.div>
            )}

            {isRevealed && (
              <motion.div
                key="birthday-reveal"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: prefersReducedMotion ? 0 : 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col items-center px-2"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(24,21,41,0.72) 0%, rgba(37,33,61,0.35) 55%, transparent 78%)',
                  }}
                />
                <motion.h1
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: prefersReducedMotion ? 0 : 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-serif text-[2.05rem] leading-[1.12] font-semibold tracking-[0.04em] text-[#F6D68B] sm:text-[2.45rem]"
                  style={{
                    textWrap: 'balance',
                    textShadow: '0 3px 16px rgba(18,14,32,0.92)',
                  }}
                >
                  HAPPY BIRTHDAY, MY LOVE!
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: prefersReducedMotion ? 0.05 : 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-3 max-w-[300px] font-sans text-[15px] leading-relaxed font-medium text-[#FFF4F0] sm:max-w-[340px] sm:text-base"
                  style={{
                    textShadow: '0 2px 12px rgba(18,14,32,0.92)',
                  }}
                >
                  Madhvi, this little universe is all yours ♡
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Thumb-Zone Action */}
      <div className="relative z-20 flex min-h-[68px] w-full max-w-[420px] items-center justify-center">
        <AnimatePresence mode="wait">
          {isIdle && (
            <motion.div
              key="open-button-wrap"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full justify-center"
            >
              {/* Soft breathing outer glow (GPU radial gradient, no CSS blur) */}
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="anim-gpu-pulse pointer-events-none absolute inset-x-8 -inset-y-3 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(244,184,204,0.65) 0%, rgba(217,107,135,0.28) 52%, transparent 76%)',
                  }}
                />
              )}

              <motion.button
                type="button"
                onClick={handleOpenSurprise}
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-8 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                  boxShadow:
                    '0 10px 28px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                }}
              >
                <span className="whitespace-nowrap">Open your surprise ♡</span>
              </motion.button>
            </motion.div>
          )}

          {isRevealed && (
            <motion.div
              key="revealed-actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.92 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0.15 : 1.05,
              }}
              className="flex items-center justify-center gap-4"
            >
              <motion.button
                type="button"
                onClick={handleReplay}
                aria-label="Replay opening surprise"
                whileHover={{ opacity: 1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2 font-sans text-xs font-medium tracking-wide text-[#FFF4F0]/85 transition-colors hover:text-[#F6D68B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6D68B]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="whitespace-nowrap">Replay</span>
              </motion.button>

              {onContinue && (
                <motion.button
                  type="button"
                  aria-label="Continue to our story"
                  onClick={() => {
                    if (settleTimerRef.current !== null) {
                      window.clearTimeout(settleTimerRef.current);
                      settleTimerRef.current = null;
                    }
                    onContinue();
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#F6D68B]/45 bg-[#FFF4F0]/14 px-4 py-2 font-sans text-xs font-medium tracking-wide text-[#F6D68B] transition-colors hover:bg-[#FFF4F0]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6D68B]"
                >
                  <span className="whitespace-nowrap">Our story ♡</span>
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
