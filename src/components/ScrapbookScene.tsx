import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SCRAPBOOK_PHOTOS } from '../data/scrapbookPhotos';
import { ScrapbookKitty, type ScrapbookKittyMood } from './ScrapbookKitty';
import { ScrapbookLightbox } from './ScrapbookLightbox';
import { SmoothImage } from './SmoothImage';

interface ScrapbookSceneProps {
  onContinue: () => void;
}

const DECORATIVE_HEARTS = [
  { id: 'sdh1', x: '8%', y: '10%', size: 12, delay: 0.2, duration: 5.4, color: '#F4B8CC' },
  { id: 'sdh2', x: '90%', y: '14%', size: 11, delay: 1.0, duration: 5.0, color: '#D96B87' },
  { id: 'sdh3', x: '10%', y: '48%', size: 12, delay: 1.5, duration: 5.8, color: '#C8B8F4' },
  { id: 'sdh4', x: '89%', y: '56%', size: 13, delay: 0.7, duration: 5.6, color: '#F4B8CC' },
  { id: 'sdh5', x: '14%', y: '86%', size: 11, delay: 1.3, duration: 5.2, color: '#F6D68B' },
];

const TRANSITION_HEARTS = [
  { id: 'sbth1', left: '16%', top: '86%', dx: '10vw', dy: '-96vh', delay: 0.04, size: 17, color: '#D96B87' },
  { id: 'sbth2', left: '62%', top: '88%', dx: '-10vw', dy: '-100vh', delay: 0.14, size: 15, color: '#F4B8CC' },
  { id: 'sbth3', left: '38%', top: '90%', dx: '8vw', dy: '-104vh', delay: 0.08, size: 19, color: '#F6D68B' },
  { id: 'sbth4', left: '80%', top: '84%', dx: '-12vw', dy: '-96vh', delay: 0.18, size: 15, color: '#D96B87' },
];

export function ScrapbookScene({ onContinue }: ScrapbookSceneProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [kittyMood, setKittyMood] = useState<ScrapbookKittyMood>('idle');
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const pushTimer = (id: number) => {
    timersRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleOpenPhoto = useCallback((index: number) => {
    setSelectedIndex(index);
    setKittyMood('viewing-photo');
  }, []);

  const handleSelectPhotoIndex = useCallback((index: number) => {
    setSelectedIndex(index);
    setKittyMood('swiped');
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setSelectedIndex(null);
    setKittyMood('idle');
  }, []);

  const handleContinueClick = () => {
    if (isTransitioningOut) return;
    setIsTransitioningOut(true);

    pushTimer(
      window.setTimeout(
        () => {
          onContinue();
        },
        prefersReducedMotion ? 320 : 1100,
      ),
    );
  };

  return (
    <main className="relative flex min-h-[100dvh] w-full flex-col items-center overflow-x-hidden px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] select-none sm:px-6">
      {/* Delicate Scrapbook Paper & Pastel Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(172deg, #FFF4F0 0%, #FCE7EF 48%, #ECE0FA 84%, #E0CEFA 100%)',
          }}
        />

        {/* Subtle scrapbook paper grain */}
        <div
          className="absolute inset-0 opacity-[0.26]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(37, 33, 61, 0.12) 0.7px, transparent 0.7px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Warm ambient center wash (pure radial gradient, no blur filter) */}
        <div
          className="absolute top-1/3 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(246,214,139,0.32) 0%, rgba(244,184,204,0.24) 48%, transparent 72%)',
          }}
        />

        {/* Tiny decorative hearts (GPU CSS animation) */}
        {DECORATIVE_HEARTS.map((heart) => (
          <div
            key={heart.id}
            className={`absolute ${prefersReducedMotion ? 'opacity-40' : 'anim-gpu-heart'}`}
            style={{
              left: heart.x,
              top: heart.y,
              '--anim-dur': `${heart.duration}s`,
              '--anim-delay': `${heart.delay}s`,
            } as CSSProperties}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
              <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
            </svg>
          </div>
        ))}
      </div>

      {/* Main Content Container */}
      <motion.div
        className="relative z-10 flex w-full max-w-[430px] flex-1 flex-col items-center md:max-w-[780px]"
        animate={{
          opacity: isTransitioningOut ? 0 : 1,
          y: isTransitioningOut ? -10 : 0,
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Header Row with Title + Cute Kitty Reaction */}
        <header className="flex w-full items-end justify-between gap-2 pt-1 pb-5">
          <div className="flex flex-1 flex-col items-start text-left">
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#25213D]/75">
              OUR LITTLE PHOTO SCRAPBOOK
            </p>
            <h1
              className="mt-1.5 font-serif text-[1.52rem] leading-tight font-semibold text-[#25213D] sm:text-[1.82rem]"
              style={{ textWrap: 'balance' }}
            >
              “A few moments I wish I could keep forever…”
            </h1>
            <p className="mt-1.5 font-sans text-[12px] font-semibold text-[#B84B69]">
              Tap any photo to open it ♡
            </p>
          </div>

          <ScrapbookKitty mood={kittyMood} />
        </header>

        {/* Handmade Polaroid Scrapbook Grid */}
        <section
          aria-label="Photo memories scrapbook"
          className="grid w-full grid-cols-2 gap-x-3.5 gap-y-5 md:grid-cols-3 md:gap-6"
        >
          {SCRAPBOOK_PHOTOS.map((photo, index) => {
            const hasImage = Boolean(photo.imageSrc) && !brokenImages[photo.id];
            const isRightColumnMobile = index % 2 === 1;

            return (
              <motion.div
                key={photo.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReducedMotion ? 0 : (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={isRightColumnMobile ? 'mt-4 md:mt-0' : ''}
              >
                <motion.button
                  type="button"
                  onClick={() => handleOpenPhoto(index)}
                  whileTap={{ scale: 0.97 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.015 }}
                  style={{ rotate: `${photo.rotationDeg}deg` }}
                  aria-label={`Open Polaroid: ${photo.caption}`}
                  className="group relative flex w-full cursor-pointer flex-col items-center rounded-xl border border-[#FFF4F0] bg-[#FFF9F6] p-2 pb-3 text-center shadow-[0_12px_24px_-10px_rgba(37,33,61,0.2)] transition-shadow hover:shadow-[0_16px_30px_-10px_rgba(217,107,135,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87] sm:p-2.5 sm:pb-3.5"
                >
                  {/* Pastel washi tape holding the Polaroid */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2 -rotate-1 rounded-xs shadow-2xs"
                    style={{ backgroundColor: photo.tapeColor }}
                  />

                  {/* Photo Frame or Heart Placeholder */}
                  <div className="relative flex aspect-[4/4.1] w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#FFF4F0] via-[#FDEAF1] to-[#EFE5FA]">
                    {hasImage ? (
                      <SmoothImage
                        src={photo.imageSrc!}
                        alt={photo.caption}
                        loading="lazy"
                        style={
                          photo.objectPosition
                            ? { objectPosition: photo.objectPosition }
                            : undefined
                        }
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover select-none transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#D96B87]/35 p-2 text-center">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="#D96B87"
                          fillOpacity="0.62"
                          aria-hidden="true"
                          className="mb-1.5"
                        >
                          <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                        </svg>
                        <span className="font-sans text-[10px] font-medium text-[#25213D]/68">
                          {photo.id}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Handwritten-style Caption & Optional Date */}
                  <div className="mt-2.5 flex w-full flex-col items-center px-1">
                    <p
                      className="font-serif text-[13px] leading-snug font-semibold italic text-[#25213D]/90 sm:text-[14px]"
                      style={{ textWrap: 'balance' }}
                    >
                      “{photo.caption}”
                    </p>
                    {photo.date && (
                      <span className="mt-1 font-sans text-[10px] font-semibold tracking-[0.1em] text-[#B84B69]">
                        {photo.date}
                      </span>
                    )}
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </section>

        {/* Closing Line & Continue CTA */}
        <footer className="mt-9 flex w-full flex-col items-center pb-2 text-center">
          <p
            className="max-w-[290px] font-serif text-[1.22rem] leading-relaxed font-semibold italic text-[#25213D] sm:text-[1.35rem]"
            style={{ textWrap: 'balance' }}
          >
            Every picture holds a moment.
            <br />
            Every moment holds a little piece of us. ♡
          </p>

          <div className="relative mt-6 flex w-full justify-center">
            {!prefersReducedMotion && (
              <span
                aria-hidden="true"
                className="anim-gpu-pulse pointer-events-none absolute inset-x-6 -inset-y-3 rounded-full"
                style={{
                  '--anim-dur': '2.8s',
                  background:
                    'radial-gradient(circle, rgba(244,184,204,0.68) 0%, rgba(246,214,139,0.38) 52%, transparent 74%)',
                } as CSSProperties}
              />
            )}

            <motion.button
              type="button"
              onClick={handleContinueClick}
              aria-label="Keep these memories close — continue to little letters"
              whileTap={{ scale: 0.97 }}
              className="relative inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-7 py-3.5 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#FFF4F0] shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B87] sm:px-8"
              style={{
                background: 'linear-gradient(135deg, #D96B87 0%, #C95776 100%)',
                boxShadow:
                  '0 10px 26px -6px rgba(217, 107, 135, 0.55), inset 0 1px 0 rgba(255, 244, 240, 0.35)',
              }}
            >
              <span className="whitespace-nowrap">Keep these memories close →</span>
            </motion.button>
          </div>
        </footer>
      </motion.div>

      {/* Enlarged Swipeable Polaroid Lightbox */}
      <ScrapbookLightbox
        photos={SCRAPBOOK_PHOTOS}
        activeIndex={selectedIndex}
        onClose={handleCloseLightbox}
        onSelectIndex={handleSelectPhotoIndex}
      />

      {/* Smooth Transition Overlay */}
      {isTransitioningOut && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {TRANSITION_HEARTS.map((item) => (
            <motion.div
              key={item.id}
              style={{ left: item.left, top: item.top }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.6 }}
              animate={{
                x: item.dx,
                y: item.dy,
                opacity: [0, 0.95, 0.8, 0],
                scale: [0.7, 1.15, 0.85],
              }}
              transition={{
                duration: 1.1,
                delay: item.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute"
            >
              <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
                <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
