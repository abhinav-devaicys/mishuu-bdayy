import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface ChemistryLabDeskProps {
  moleculesBonded: boolean;
  showMoleculeHint: boolean;
  secretNoteOpen: boolean;
  onBondMolecules: () => void;
  onToggleSecretNote: () => void;
}

export function ChemistryLabDesk({
  moleculesBonded,
  showMoleculeHint,
  secretNoteOpen,
  onBondMolecules,
  onToggleSecretNote,
}: ChemistryLabDeskProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex w-full max-w-[336px] flex-col items-center">
      {/* Hidden Secret Note Popover when clickable test tube is tapped */}
      <AnimatePresence>
        {secretNoteOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -top-14 right-0 z-40 max-w-[235px] rounded-2xl border px-3.5 py-2.5 text-center shadow-lg"
            style={{
              background:
                'linear-gradient(155deg, rgba(255,244,240,0.98) 0%, rgba(244,184,204,0.35) 100%)',
              borderColor: 'rgba(217, 107, 135, 0.45)',
            }}
          >
            <p className="font-serif text-[13.5px] leading-snug font-semibold italic text-[#25213D]">
              “Some compliments stay in your heart longer than you expect.”
            </p>
            <button
              type="button"
              onClick={onToggleSecretNote}
              aria-label="Close secret note"
              className="mt-1 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full px-3 font-sans text-[11px] font-semibold tracking-wide text-[#B84B69] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B87]"
            >
              Close ♡
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Molecules Stage floating right above the chemistry desk */}
      <div className="relative z-30 flex h-[68px] w-full items-center justify-center">
        {/* Tap hint */}
        <motion.span
          initial={false}
          animate={{
            opacity: showMoleculeHint && !moleculesBonded ? 0.9 : 0,
            y: showMoleculeHint && !moleculesBonded ? 0 : 4,
          }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute -top-2 font-sans text-[11px] font-semibold tracking-wide text-[#B84B69]"
        >
          Tap the molecules
        </motion.span>

        <div className="relative flex items-center justify-center">
          {/* Glowing bond line between molecules */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: moleculesBonded ? 1 : 0,
              scaleX: moleculesBonded ? 1 : 0.2,
            }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[3px] w-16 rounded-full"
            style={{
              background:
                'linear-gradient(90deg, #F4B8CC 0%, #F6D68B 50%, #C8B8F4 100%)',
              boxShadow: '0 0 12px rgba(246, 214, 139, 0.85)',
            }}
          />

          {/* Heart-shaped sparkle popping between bonded molecules */}
          {moleculesBonded && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.3, y: 6 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, y: 0 }
                  : {
                      opacity: [0, 1, 1],
                      scale: [0.3, 1.25, 1],
                      y: [6, -6, -2],
                    }
              }
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute z-30 flex items-center justify-center"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#D96B87"
              >
                <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
              </svg>
            </motion.div>
          )}

          {/* Left Molecule (Blush Pink / Rose Berry) */}
          <motion.button
            type="button"
            onClick={onBondMolecules}
            disabled={moleculesBonded}
            aria-label={moleculesBonded ? 'Bonded molecule' : 'Tap glowing pink molecule'}
            initial={false}
            animate={
              moleculesBonded
                ? { x: -24, y: 0, scale: 1.06 }
                : prefersReducedMotion
                  ? { x: -56, y: 0, scale: 1 }
                  : { x: -56, y: [0, -5, 0], scale: [1, 1.05, 1] }
            }
            transition={{
              duration: moleculesBonded ? 0.75 : 3.2,
              repeat: moleculesBonded || prefersReducedMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            whileTap={!moleculesBonded ? { scale: 0.92 } : undefined}
            className="relative z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B87] disabled:cursor-default"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border shadow-md"
              style={{
                background:
                  'radial-gradient(circle at 32% 30%, #FFF4F0 0%, #F4B8CC 45%, #D96B87 100%)',
                borderColor: 'rgba(255, 244, 240, 0.85)',
                boxShadow: '0 0 16px rgba(244, 184, 204, 0.75)',
              }}
            >
              {/* Cute orbiting mini atom dot */}
              <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-[#F6D68B] shadow-xs" />
            </span>
          </motion.button>

          {/* Right Molecule (Dream Lavender / Champagne Gold) */}
          <motion.button
            type="button"
            onClick={onBondMolecules}
            disabled={moleculesBonded}
            aria-label={moleculesBonded ? 'Bonded molecule' : 'Tap glowing lavender molecule'}
            initial={false}
            animate={
              moleculesBonded
                ? { x: 24, y: 0, scale: 1.06 }
                : prefersReducedMotion
                  ? { x: 56, y: 0, scale: 1 }
                  : { x: 56, y: [0, 5, 0], scale: [1, 1.05, 1] }
            }
            transition={{
              duration: moleculesBonded ? 0.75 : 3.4,
              repeat: moleculesBonded || prefersReducedMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            whileTap={!moleculesBonded ? { scale: 0.92 } : undefined}
            className="relative z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B8F4] disabled:cursor-default"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border shadow-md"
              style={{
                background:
                  'radial-gradient(circle at 32% 30%, #FFF4F0 0%, #C8B8F4 52%, #9B83E2 100%)',
                borderColor: 'rgba(255, 244, 240, 0.85)',
                boxShadow: '0 0 16px rgba(200, 184, 244, 0.78)',
              }}
            >
              <span className="absolute bottom-1.5 left-1.5 h-2.5 w-2.5 rounded-full bg-[#F4B8CC] shadow-xs" />
            </span>
          </motion.button>
        </div>
      </div>

      {/* Chemistry Desk Surface with Colorful Test Tubes & Hidden Surprise Tube */}
      <div className="relative z-20 flex w-full flex-col items-center">
        <div className="relative z-30 -mb-2 flex w-full items-end justify-between px-6">
          {/* Left Test Tube Rack (3 colorful bubbling tubes) */}
          <div aria-hidden="true" className="relative flex items-end gap-1.5">
            {/* Wooden mini rack bar */}
            <div className="absolute right-0 bottom-2 left-0 h-1.5 rounded-full bg-[#CFA284]" />

            {/* Tube 1 - Blush Pink */}
            <div className="relative flex h-12 w-3.5 flex-col justify-end overflow-hidden rounded-b-full rounded-t-sm border border-[#25213D]/18 bg-[#FFF4F0]/75">
              <div className="h-7 w-full bg-gradient-to-t from-[#D96B87] to-[#F4B8CC]" />
            </div>

            {/* Tube 2 - Dream Lavender */}
            <div className="relative flex h-14 w-3.5 flex-col justify-end overflow-hidden rounded-b-full rounded-t-sm border border-[#25213D]/18 bg-[#FFF4F0]/75">
              <div className="h-9 w-full bg-gradient-to-t from-[#9B83E2] to-[#C8B8F4]" />
            </div>

            {/* Tube 3 - Champagne Gold */}
            <div className="relative flex h-11 w-3.5 flex-col justify-end overflow-hidden rounded-b-full rounded-t-sm border border-[#25213D]/18 bg-[#FFF4F0]/75">
              <div className="h-6 w-full bg-gradient-to-t from-[#E8B85C] to-[#F6D68B]" />
            </div>
          </div>

          {/* Center Cute Round Flask */}
          <div aria-hidden="true" className="relative flex flex-col items-center">
            <div className="h-3 w-3 rounded-t-xs border-x border-t border-[#25213D]/20 bg-[#FFF4F0]/80" />
            <div className="relative flex h-8 w-8 items-end justify-center overflow-hidden rounded-full border border-[#25213D]/20 bg-[#FFF4F0]/75">
              <div className="h-4.5 w-full bg-gradient-to-t from-[#F4B8CC] to-[#C8B8F4]/70" />
            </div>
          </div>

          {/* Right Clickable Secret Test Tube (Hidden Surprise) */}
          <motion.button
            type="button"
            onClick={onToggleSecretNote}
            aria-label="Tap tiny sparkling test tube for a secret note"
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [4, 7, 4], y: [0, -1.5, 0] }
            }
            transition={{ duration: 3.6, repeat: prefersReducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
            whileTap={{ scale: 0.92 }}
            className="relative flex min-h-[48px] min-w-[44px] cursor-pointer items-end justify-center pb-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B87]"
          >
            {/* Subtle sparkle cue on secret tube */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 right-1 h-2 w-2 rounded-full bg-[#F6D68B] shadow-[0_0_8px_#F6D68B]"
            />
            <div className="relative flex h-12 w-4 flex-col justify-end overflow-hidden rounded-b-full rounded-t-sm border border-[#D96B87]/45 bg-[#FFF4F0]/85 shadow-sm">
              <div className="h-7 w-full bg-gradient-to-t from-[#D96B87] via-[#F4B8CC] to-[#F6D68B]" />
            </div>
          </motion.button>
        </div>

        {/* Desk Top */}
        <div
          className="relative z-20 h-4.5 w-full rounded-2xl border shadow-md"
          style={{
            background: 'linear-gradient(180deg, #FFF7F2 0%, #EED5C7 100%)',
            borderColor: 'rgba(37, 33, 61, 0.14)',
          }}
        />
        <div
          className="relative z-10 h-4 w-[88%] rounded-b-xl border-x border-b"
          style={{
            background: 'linear-gradient(180deg, #E2C0AF 0%, #D4AC98 100%)',
            borderColor: 'rgba(37, 33, 61, 0.1)',
          }}
        />
      </div>
    </div>
  );
}
