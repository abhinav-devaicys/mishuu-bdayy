/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { OpeningHero } from './components/OpeningHero';
import { TuitionClassroomScene } from './components/TuitionClassroomScene';
import { FirstHiScene } from './components/FirstHiScene';
import { ChemistryScene } from './components/ChemistryScene';
import { BecameUsScene } from './components/BecameUsScene';
import { FirstDateScene } from './components/FirstDateScene';
import { LittleThingsScene } from './components/LittleThingsScene';
import { ScrapbookScene } from './components/ScrapbookScene';
import { LettersScene } from './components/LettersScene';
import { CakeCelebrationScene } from './components/CakeCelebrationScene';
import { FinalSurpriseScene } from './components/FinalSurpriseScene';

type StoryChapter =
  | 'opening'
  | 'chapter-1'
  | 'chapter-2'
  | 'chapter-3'
  | 'chapter-4'
  | 'chapter-5'
  | 'chapter-6'
  | 'chapter-7'
  | 'chapter-8'
  | 'chapter-9'
  | 'chapter-10';

const CHAPTER_TRANSITION = { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const };

export default function App() {
  const [chapter, setChapter] = useState<StoryChapter>('opening');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [chapter]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#FFF4F0]">
        <AnimatePresence mode="wait">
          {chapter === 'opening' && (
            <motion.div
              key="scene-opening"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={CHAPTER_TRANSITION}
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
              transition={CHAPTER_TRANSITION}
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
              transition={CHAPTER_TRANSITION}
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
              transition={CHAPTER_TRANSITION}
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
              transition={CHAPTER_TRANSITION}
              className="w-full"
            >
              <BecameUsScene
                onContinue={() => setChapter('chapter-5')}
              />
            </motion.div>
          )}

          {chapter === 'chapter-5' && (
            <motion.div
              key="scene-chapter-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={CHAPTER_TRANSITION}
              className="w-full"
            >
              <FirstDateScene
                onContinue={() => setChapter('chapter-6')}
              />
            </motion.div>
          )}

          {chapter === 'chapter-6' && (
            <motion.div
              key="scene-chapter-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={CHAPTER_TRANSITION}
              className="w-full"
            >
              <LittleThingsScene
                onContinue={() => setChapter('chapter-7')}
              />
            </motion.div>
          )}

          {chapter === 'chapter-7' && (
            <motion.div
              key="scene-chapter-7"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={CHAPTER_TRANSITION}
              className="w-full"
            >
              <ScrapbookScene
                onContinue={() => setChapter('chapter-8')}
              />
            </motion.div>
          )}

          {chapter === 'chapter-8' && (
            <motion.div
              key="scene-chapter-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={CHAPTER_TRANSITION}
              className="w-full"
            >
              <LettersScene
                onContinue={() => setChapter('chapter-9')}
              />
            </motion.div>
          )}

          {chapter === 'chapter-9' && (
            <motion.div
              key="scene-chapter-9"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={CHAPTER_TRANSITION}
              className="w-full"
            >
              <CakeCelebrationScene
                onContinue={() => setChapter('chapter-10')}
              />
            </motion.div>
          )}

          {chapter === 'chapter-10' && (
            <motion.div
              key="scene-chapter-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={CHAPTER_TRANSITION}
              className="w-full"
            >
              <FinalSurpriseScene onReplayStory={() => setChapter('opening')} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
