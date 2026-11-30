import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import type { ScrapbookPhotoItem } from '../data/scrapbookPhotos';
import { SmoothImage } from './SmoothImage';

interface ScrapbookLightboxProps {
  photos: ScrapbookPhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

const LIGHTBOX_HEARTS = [
  { id: 'lbh1', left: '14%', top: '76%', dx: -10, dy: -120, size: 13, delay: 0.1, duration: 4.2, color: '#F4B8CC' },
  { id: 'lbh2', left: '84%', top: '72%', dx: 12, dy: -135, size: 12, delay: 0.5, duration: 4.5, color: '#F6D68B' },
  { id: 'lbh3', left: '24%', top: '26%', dx: 8, dy: -70, size: 11, delay: 0.8, duration: 3.9, color: '#D96B87' },
  { id: 'lbh4', left: '78%', top: '28%', dx: -8, dy: -75, size: 11, delay: 1.1, duration: 4.1, color: '#C8B8F4' },
];

export function ScrapbookLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: ScrapbookLightboxProps) {
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;
  const onCloseRef = useRef(onClose);
  const onSelectIndexRef = useRef(onSelectIndex);

  useEffect(() => {
    onCloseRef.current = onClose;
    onSelectIndexRef.current = onSelectIndex;
  }, [onClose, onSelectIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
      if (event.key === 'ArrowRight' && activeIndex !== null) {
        onSelectIndexRef.current((activeIndex + 1) % photos.length);
      }
      if (event.key === 'ArrowLeft' && activeIndex !== null) {
        onSelectIndexRef.current((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % photos.length);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          key="scrapbook-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Memory photo ${activeIndex + 1} of ${photos.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#25213D]/78 px-5 py-6 select-none"
          onClick={onClose}
        >
          {/* Subtle floating hearts when a Polaroid opens */}
          {!prefersReducedMotion && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {LIGHTBOX_HEARTS.map((heart) => (
                <motion.div
                  key={`${activePhoto.id}-${heart.id}`}
                  style={{ left: heart.left, top: heart.top }}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                  animate={{
                    opacity: [0, 0.85, 0.6, 0],
                    x: heart.dx,
                    y: heart.dy,
                    scale: [0.5, 1.05, 0.85],
                  }}
                  transition={{
                    duration: heart.duration,
                    delay: heart.delay,
                    repeat: prefersReducedMotion ? 0 : Infinity,
                    ease: 'easeOut',
                  }}
                  className="absolute"
                >
                  <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
                    <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                  </svg>
                </motion.div>
              ))}
            </div>
          )}

          {/* Top Bar: Counter + Easy-to-Tap Close Button */}
          <div
            className="relative z-20 mb-3 flex w-full max-w-[340px] items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-sans text-xs font-semibold tracking-[0.14em] text-[#FFF4F0]/90">
              {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo view"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#FFF4F0]/40 bg-[#FFF4F0]/92 text-[#25213D] shadow-md transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6D68B]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M18 6L6 18" />
                <path d="M6 6L18 18" />
              </svg>
            </button>
          </div>

          {/* Swipeable Enlarged Polaroid Card */}
          <motion.div
            key={activePhoto.id}
            onClick={(e) => e.stopPropagation()}
            drag={prefersReducedMotion ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex w-full max-w-[330px] cursor-grab flex-col items-center rounded-2xl border border-[#FFF4F0] bg-[#FFF9F6] p-3.5 pb-5 shadow-[0_24px_48px_-12px_rgba(20,16,38,0.45)] active:cursor-grabbing"
          >
            {/* Washi tape top accent */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 -rotate-1 rounded-xs shadow-2xs"
              style={{ backgroundColor: activePhoto.tapeColor }}
            />

            {/* Photograph or Heart Placeholder */}
            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#FFF4F0] via-[#FDEAF1] to-[#EFE5FA]">
              {activePhoto.imageSrc && !brokenIds[activePhoto.id] ? (
                <SmoothImage
                  src={activePhoto.imageSrc}
                  alt={activePhoto.caption}
                  onError={() =>
                    setBrokenIds((prev) => ({ ...prev, [activePhoto.id]: true }))
                  }
                  wrapperClassName="w-full"
                  className="max-h-[48dvh] w-full object-contain select-none"
                />
              ) : (
                <div className="flex aspect-[4/4] w-full flex-col items-center justify-center border border-dashed border-[#D96B87]/35 p-6 text-center">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="#D96B87"
                    fillOpacity="0.65"
                    className="mb-2.5"
                    aria-hidden="true"
                  >
                    <path d="M12 20.8C11.6 20.8 11.2 20.6 10.9 20.4C5.4 15.6 2 12.6 2 8.7C2 5.6 4.4 3.2 7.5 3.2C9.3 3.2 11 4.1 12 5.4C13 4.1 14.7 3.2 16.5 3.2C19.6 3.2 22 5.6 22 8.7C22 12.6 18.6 15.6 13.1 20.4C12.8 20.6 12.4 20.8 12 20.8Z" />
                  </svg>
                  <p className="font-serif text-base font-semibold italic text-[#B84B69]">
                    Waiting for our photo ♡
                  </p>
                  <p className="mt-1 font-sans text-[11px] font-medium tracking-wide text-[#25213D]/68">
                    {activePhoto.id}
                  </p>
                </div>
              )}
            </div>

            {/* Handwritten-style Caption & Optional Date */}
            <div className="mt-3.5 flex w-full flex-col items-center px-2 text-center">
              <p
                className="font-serif text-[1.18rem] leading-snug font-semibold italic text-[#25213D]"
                style={{ textWrap: 'balance' }}
              >
                “{activePhoto.caption}”
              </p>
              {activePhoto.date && (
                <span className="mt-1.5 font-sans text-[11px] font-semibold tracking-[0.12em] text-[#B84B69]">
                  {activePhoto.date}
                </span>
              )}
            </div>
          </motion.div>

          {/* Touch-friendly Swipe / Arrow Navigation */}
          <div
            className="relative z-20 mt-4 flex w-full max-w-[330px] items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#FFF4F0]/35 bg-[#FFF4F0]/88 text-[#25213D] shadow-sm transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6D68B]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18L9 12L15 6" />
              </svg>
            </button>

            <span className="font-sans text-[11.5px] font-medium tracking-wide text-[#FFF4F0]/85">
              Swipe left or right
            </span>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#FFF4F0]/35 bg-[#FFF4F0]/88 text-[#25213D] shadow-sm transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6D68B]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18L15 12L9 6" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
