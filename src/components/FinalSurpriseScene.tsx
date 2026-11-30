import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  FINAL_BIRTHDAY_SCREEN_COPY,
  FINAL_FOREVER_LETTER,
} from '../data/finalLetter';
import {
  FinalForeverKitty,
  type FinalKittyPose,
} from './FinalForeverKitty';
import {
  StarryFireworksBackdrop,
  type SkyMode,
} from './StarryFireworksBackdrop';

interface FinalSurpriseSceneProps {
  onReplayStory: () => void;
}

type SceneStage =
  | 'envelope-offer'
  | 'envelope-opening'
  | 'letter-reading'
  | 'kitty-finale'
  | 'final-screen';

export function FinalSurpriseScene({ onReplayStory }: FinalSurpriseSceneProps) {
  const [stage, setStage] = useState<SceneStage>('envelope-offer');
  const [skyMode, setSkyMode] = useState<SkyMode>('settling');
  const [kittyPose, setKittyPose] = useState<FinalKittyPose>('walking');
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const [showSignOff, setShowSignOff] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);
  const letterScrollRef = useRef<HTMLDivElement | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const pushTimer = (id: number) => {
    timersRef.current.push(id);
  };

  // Entrance choreography: settling fireworks dissipate -> peaceful starry sky, kitty walks to center -> offers envelope
  useEffect(() => {
    const settleId = window.setTimeout(
      () => setSkyMode('peaceful'),
      prefersReducedMotion ? 100 : 2100,
    );
    const offerId = window.setTimeout(
      () => setKittyPose('offering'),
      prefersReducedMotion ? 100 : 1250,
    );

    return () => {
      window.clearTimeout(settleId);
      window.clearTimeout(offerId);
      clearTimers();
    };
  }, [prefersReducedMotion]);

  // Gradually reveal letter paragraphs when in 'letter-reading'
  useEffect(() => {
    if (stage !== 'letter-reading') return;

    const total = FINAL_FOREVER_LETTER.paragraphs.length;

    if (prefersReducedMotion) {
      setVisibleParagraphs(total);
      setShowSignOff(true);
      return;
    }

    if (visibleParagraphs >= total) {
      const signTimer = window.setTimeout(() => {
        setShowSignOff(true);
      }, 650);
      return () => window.clearTimeout(signTimer);
    }

    const revealTimer = window.setTimeout(
      () => {
        setVisibleParagraphs((prev) => Math.min(prev + 1, total));
      },
      visibleParagraphs === 0 ? 360 : 880,
    );

    return () => window.clearTimeout(revealTimer);
  }, [stage, visibleParagraphs, prefersReducedMotion]);

  // Gently auto-scroll the parchment as new paragraphs reveal
  useEffect(() => {
    if (stage !== 'letter-reading' || !letterScrollRef.current) return;
    if (visibleParagraphs <= 2 && !showSignOff) return;
    letterScrollRef.current.scrollTo({
      top: letterScrollRef.current.scrollHeight,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [stage, visibleParagraphs, showSignOff, prefersReducedMotion]);

  const handleOpenEnvelope = () => {
    if (stage !== 'envelope-offer') return;
    clearTimers();

    if (prefersReducedMotion) {
      setVisibleParagraphs(FINAL_FOREVER_LETTER.paragraphs.length);
      setShowSignOff(true);
      setStage('letter-reading');
      return;
    }

    setStage('envelope-opening');
    pushTimer(
      window.setTimeout(() => {
        setVisibleParagraphs(0);
        setShowSignOff(false);
        setStage('letter-reading');
      }, 950),
    );
  };

  const handleRevealFullLetter = () => {
    setVisibleParagraphs(FINAL_FOREVER_LETTER.paragraphs.length);
    setShowSignOff(true);
  };

  const handleFinishLetter = () => {
    clearTimers();
    setStage('kitty-finale');
    setKittyPose('hugging');

    if (prefersReducedMotion) {
      pushTimer(
        window.setTimeout(() => {
          setKittyPose('celebrating');
          setSkyMode('finale');
          setStage('final-screen');
        }, 700),
      );
      return;
    }

    // 1. Kitty hugs envelope with closed eyes & blush + heart above head
    // 2. Kitty blows a tiny kiss toward the viewer
    pushTimer(
      window.setTimeout(() => {
        setKittyPose('blowing-kiss');
      }, 1500),
    );

    // 3. Kitty waves cutely
    pushTimer(
      window.setTimeout(() => {
        setKittyPose('waving');
      }, 2950),
    );

    // 4. Transition smoothly to the final birthday fireworks screen
    pushTimer(
      window.setTimeout(() => {
        setKittyPose('celebrating');
        setSkyMode('finale');
        setStage('final-screen');
      }, 4500),
    );
  };

  const handleReadLetterAgain = () => {
    clearTimers();
    setSkyMode('peaceful');
    setVisibleParagraphs(FINAL_FOREVER_LETTER.paragraphs.length);
    setShowSignOff(true);
    setStage('letter-reading');
  };

  const isLetterRevealedComplete =
    visibleParagraphs >= FINAL_FOREVER_LETTER.paragraphs.length && showSignOff;

  return (
    <main className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-5 pt-[max(1.15rem,env(safe-area-inset-top))] pb-[max(1.35rem,env(safe-area-inset-bottom))] select-none sm:px-6">
      <StarryFireworksBackdrop mode={skyMode} />

      <div className="relative z-10 flex w-full max-w-[420px] flex-1 flex-col items-center justify-between">
        <AnimatePresence mode="wait">
          {/* STAGE 1 & 2: Kitty brings & offers sealed envelope, then envelope opens */}
          {(stage === 'envelope-offer' || stage === 'envelope-opening') && (
            <motion.section
              key="stage-envelope"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-1 flex-col items-center justify-between py-2 text-center"
            >
              <div className="pt-2">
                <p className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F6D68B]/85">
                  {FINAL_FOREVER_LETTER.eyebrow}
                </p>
                <h1
                  className="mt-2.5 max-w-[300px] font-serif text-[1.52rem] leading-snug font-semibold italic text-[#FFF4F0] sm:text-[1.72rem]"
                  style={{ textWrap: 'balance' }}
                >
                  One last note, written just for you… ♡
                </h1>
              </div>

              {/* Center Kitty + Interactive Sealed Envelope */}
              <div className="relative flex w-full flex-col items-center justify-center gap-5">
                <FinalForeverKitty pose={kittyPose} showEnvelope={stage === 'envelope-offer'} />

                {/* Tappable Sealed Envelope */}
                <motion.button
                  type="button"
                  onClick={handleOpenEnvelope}
                  disabled={stage === 'envelope-opening'}
                  whileTap={{ scale: 0.97 }}
                  className="group relative flex min-h-[126px] w-full max-w-[270px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#F6D68B]/45 p-4 text-center shadow-[0_18px_40px_rgba(12,10,24,0.5)] transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6D68B]"
                  style={{
                    background:
                      'linear-gradient(155deg, #FFF4F0 0%, #FCE6EE 65%, #F7DAE6 100%)',
                  }}
                  aria-label="Open final letter envelope from Abhinav"
                >
                  {/* Soft golden aura behind envelope (pure radial gradient) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl opacity-80 transition-opacity group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(246,214,139,0.34) 0%, rgba(244,184,204,0.18) 58%, transparent 78%)',
                    }}
                  />

                  {/* Animated Envelope Flap */}
                  <motion.div
                    aria-hidden="true"
                    className="mb-1.5 flex items-center justify-center"
                    animate={
                      stage === 'envelope-opening'
                        ? { y: -8, scale: 1.06, opacity: 0.8 }
                        : { y: 0, scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <svg width="76" height="52" viewBox="0 0 80 56">
                      <rect
                        x="2"
                        y="6"
                        width="76"
                        height="46"
                        rx="6"
                        fill="#FFF8F5"
                        stroke="#D96B87"
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M3 8 L40 33 L77 8"
                        fill="none"
                        stroke="#D96B87"
                        strokeOpacity="0.6"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      {/* Wax heart seal */}
                      <circle cx="40" cy="30" r="9.5" fill="#D96B87" />
                      <path
                        d="M40 27.2C39.2 26.2 37.8 25.8 36.7 26.3C35.5 26.8 34.9 28.2 35.4 29.5C36.1 31.2 40 34 40 34C40 34 43.9 31.2 44.6 29.5C45.1 28.2 44.5 26.8 43.3 26.3C42.2 25.8 40.8 26.2 40 27.2Z"
                        fill="#FFF4F0"
                      />
                    </svg>
                  </motion.div>

                  <p className="font-serif text-[1.15rem] font-semibold italic text-[#25213D]">
                    For Mishuu ♡
                  </p>
                  <p className="mt-0.5 font-sans text-[12px] font-semibold text-[#B84B69]">
                    {stage === 'envelope-opening'
                      ? 'Opening gently…'
                      : 'Tap to open the letter 💌'}
                  </p>
                </motion.button>
              </div>

              <div className="min-h-[32px]" aria-hidden="true" />
            </motion.section>
          )}

          {/* STAGE 3: Unfolding Handwritten Letter with Soft Golden Glow */}
          {stage === 'letter-reading' && (
            <motion.section
              key="stage-letter"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full flex-1 flex-col items-center justify-between py-1"
            >
              <div className="pt-0.5 text-center">
                <p className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F6D68B]/85">
                  {FINAL_FOREVER_LETTER.eyebrow}
                </p>
              </div>

              {/* Soft golden glow behind the unfolding letter (pure radial gradient) */}
              <div className="relative my-2 flex w-full flex-1 items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-3xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(246,214,139,0.34) 0%, rgba(244,184,204,0.18) 54%, transparent 76%)',
                  }}
                />

                {/* Unfolding Parchment Card */}
                <div
                  ref={letterScrollRef}
                  className="relative max-h-[63dvh] w-full overflow-y-auto rounded-2xl border border-[#F6D68B]/55 px-5 py-5 text-left shadow-[0_20px_48px_rgba(12,10,24,0.5)] sm:px-6 sm:py-6"
                  style={{
                    background:
                      'linear-gradient(175deg, #FFF7F3 0%, #FFF1EB 55%, #FCEBF1 100%)',
                  }}
                >
                  {/* Tiny decorative golden heart header */}
                  <div className="mb-3 flex items-center justify-between border-b border-[#D96B87]/18 pb-2.5">
                    <span className="font-serif text-[1.22rem] font-semibold italic text-[#D96B87] sm:text-[1.32rem]">
                      {FINAL_FOREVER_LETTER.salutation}
                    </span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="#D96B87" aria-hidden="true">
                      <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                    </svg>
                  </div>

                  {/* Gradually Revealed Paragraphs */}
                  <div aria-live="polite" className="space-y-3 select-text">
                    {FINAL_FOREVER_LETTER.paragraphs
                      .slice(0, visibleParagraphs)
                      .map((paragraph, idx) => (
                        <motion.p
                          key={`letter-p-${idx}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                          className="font-serif text-[1.08rem] leading-[1.6] font-medium text-[#25213D] sm:text-[1.16rem]"
                        >
                          {paragraph}
                        </motion.p>
                      ))}

                    {showSignOff && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65 }}
                        className="pt-2 font-serif text-[1.22rem] font-semibold italic text-[#D96B87] sm:text-[1.32rem]"
                      >
                        {FINAL_FOREVER_LETTER.signOff}
                      </motion.p>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Controls */}
              <div className="flex min-h-[56px] w-full items-center justify-center pt-1">
                {!isLetterRevealedComplete ? (
                  <button
                    type="button"
                    onClick={handleRevealFullLetter}
                    aria-label="Read full letter now"
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-5 py-2.5 font-sans text-xs font-medium text-[#FFF4F0]/85 underline-offset-4 transition-colors hover:text-[#F6D68B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6D68B]"
                  >
                    Read full letter now
                  </button>
                ) : (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleFinishLetter}
                    aria-label="Hold this close and continue"
                    className="inline-flex min-h-[50px] cursor-pointer items-center justify-center rounded-full px-7 py-3 font-sans text-[15px] font-semibold text-[#FFF4F0] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4B8CC] sm:px-8"
                    style={{
                      background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                      boxShadow:
                        '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                    }}
                  >
                    <span className="whitespace-nowrap">Hold this close ♡</span>
                  </motion.button>
                )}
              </div>
            </motion.section>
          )}

          {/* STAGE 4: Kitty's Final Emotional Animation Sequence */}
          {stage === 'kitty-finale' && (
            <motion.section
              key="stage-kitty-finale"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="flex w-full flex-1 flex-col items-center justify-center gap-6 text-center"
            >
              <FinalForeverKitty pose={kittyPose} showEnvelope />

              <AnimatePresence mode="wait">
                <motion.p
                  key={kittyPose}
                  aria-live="polite"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="max-w-[280px] font-serif text-[1.42rem] leading-snug font-semibold italic text-[#FFF4F0] sm:text-[1.58rem]"
                >
                  {kittyPose === 'hugging' && 'Holding every word close to heart… ♡'}
                  {kittyPose === 'blowing-kiss' && 'Sending you the sweetest birthday kiss…'}
                  {kittyPose === 'waving' && 'Happy Birthday, my Mishuu!'}
                </motion.p>
              </AnimatePresence>
            </motion.section>
          )}

          {/* STAGE 5: Final Birthday Screen with Fireworks & Replay Actions */}
          {stage === 'final-screen' && (
            <motion.section
              key="stage-final-screen"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.3 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-1 flex-col items-center justify-between pt-3 pb-1 text-center"
            >
              {/* Top Celebratory Typography */}
              <div className="flex flex-col items-center pt-3 sm:pt-5">
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.25 : 0.65, delay: prefersReducedMotion ? 0 : 0.1 }}
                  className="font-sans text-[12px] font-bold tracking-[0.18em] text-[#F6D68B] sm:text-[13px]"
                >
                  {FINAL_BIRTHDAY_SCREEN_COPY.headline}
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0.25 : 0.75, delay: prefersReducedMotion ? 0 : 0.22 }}
                  className="mt-2.5 font-serif text-[2.25rem] leading-tight font-semibold italic text-[#FFF4F0] sm:text-[2.6rem]"
                  style={{
                    textShadow: '0 6px 24px rgba(244, 184, 204, 0.35)',
                    textWrap: 'balance',
                  }}
                >
                  {FINAL_BIRTHDAY_SCREEN_COPY.names}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.25 : 0.75, delay: prefersReducedMotion ? 0 : 0.38 }}
                  className="mt-3 max-w-[300px] font-sans text-[14px] leading-relaxed font-medium text-[#FFF4F0]/86 sm:text-[15px]"
                  style={{ textWrap: 'balance' }}
                >
                  {FINAL_BIRTHDAY_SCREEN_COPY.subtitle}
                </motion.p>
              </div>

              {/* Center Celebrating Kitty */}
              <div className="relative my-2 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 h-10 w-48 rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(246,214,139,0.28) 0%, rgba(244,184,204,0.2) 55%, transparent 78%)',
                  }}
                />
                <FinalForeverKitty pose="celebrating" showEnvelope={false} compact />
              </div>

              {/* Bottom Replay Interactions */}
              <div className="flex w-full flex-col items-center gap-2.5 pb-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={onReplayStory}
                  aria-label="Replay our story from the beginning"
                  className="inline-flex min-h-[50px] w-full max-w-[290px] cursor-pointer items-center justify-center rounded-full px-6 py-3 font-sans text-[14.5px] font-semibold text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4B8CC]"
                  style={{
                    background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                    boxShadow:
                      '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
                  }}
                >
                  <span className="whitespace-nowrap">
                    {FINAL_BIRTHDAY_SCREEN_COPY.replayStoryLabel}
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleReadLetterAgain}
                  aria-label="Read the final letter again"
                  className="inline-flex min-h-[46px] w-full max-w-[290px] cursor-pointer items-center justify-center rounded-full border border-[#F6D68B]/45 bg-[#FFF4F0]/14 px-6 py-2.5 font-sans text-[13.5px] font-semibold text-[#F6D68B] transition-colors hover:bg-[#FFF4F0]/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6D68B]"
                >
                  <span className="whitespace-nowrap">
                    {FINAL_BIRTHDAY_SCREEN_COPY.readLetterAgainLabel}
                  </span>
                </motion.button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
