/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OpeningHero } from './components/OpeningHero';
import { TuitionClassroomScene } from './components/TuitionClassroomScene';
import { FirstHiScene } from './components/FirstHiScene';
import { ChemistryScene } from './components/ChemistryScene';
import { BecameUsScene } from './components/BecameUsScene';

type StoryChapter =
  | 'opening'
  | 'chapter-1'
  | 'chapter-2'
  | 'chapter-3'
  | 'chapter-4'
  | 'chapter-5-transition';

export default function App() {
  const [chapter, setChapter] = useState<StoryChapter>('opening');

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#FFF4F0]">
      <AnimatePresence mode="wait">
        {chapter === 'opening' && (
          <motion.div
            key="scene-opening"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <OpeningHero onContinue={() => setChapter('chapter-1')} />
          </motion.div>
        )}

        {chapter === 'chapter-1' && (
          <motion.div
            key="scene-chapter-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <TuitionClassroomScene
              onContinue={() => setChapter('chapter-2')}
            />
          </motion.div>
        )}

        {chapter === 'chapter-2' && (
          <motion.div
            key="scene-chapter-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <FirstHiScene
              onContinue={() => setChapter('chapter-3')}
            />
          </motion.div>
        )}

        {chapter === 'chapter-3' && (
          <motion.div
            key="scene-chapter-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <ChemistryScene
              onContinue={() => setChapter('chapter-4')}
            />
          </motion.div>
        )}

        {chapter === 'chapter-4' && (
          <motion.div
            key="scene-chapter-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <BecameUsScene
              onContinue={() => setChapter('chapter-5-transition')}
            />
          </motion.div>
        )}

        {chapter === 'chapter-5-transition' && (
          <motion.main
            key="scene-chapter-5-transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-6 text-center select-none"
            style={{
              background:
                'linear-gradient(170deg, #FFF4F0 0%, #FCE8F0 55%, #EDE3FA 100%)',
            }}
          >
            <p className="font-sans text-xs font-medium tracking-[0.08em] text-[#25213D]/60">
              Next Chapter
            </p>
            <h1
              className="mt-3 font-serif text-[2rem] leading-tight font-semibold text-[#25213D] sm:text-[2.35rem]"
              style={{ textWrap: 'balance' }}
            >
              Our Story Continues ♡
            </h1>
            <p className="mt-2.5 max-w-[290px] font-sans text-[15px] leading-relaxed font-medium text-[#25213D]/75">
              And every day since 28 May has been my favourite chapter…
            </p>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setChapter('chapter-4')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#D96B87]/35 bg-[#FFF4F0]/80 px-5 py-2.5 font-sans text-xs font-semibold text-[#D96B87] transition-colors hover:bg-[#F4B8CC]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B87]"
              >
                <span className="whitespace-nowrap">Back to 28 May</span>
              </button>
              <button
                type="button"
                onClick={() => setChapter('opening')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-4 py-2.5 font-sans text-xs font-medium text-[#25213D]/70 transition-colors hover:text-[#25213D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B87]"
              >
                <span className="whitespace-nowrap">Replay Opening</span>
              </button>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
