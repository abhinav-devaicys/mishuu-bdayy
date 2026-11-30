/**
 * Photo Slots for "Our Little Photo Scrapbook"
 */

export interface ScrapbookPhotoItem {
  id:
    | 'photo-mishuu-1'
    | 'photo-us-1'
    | 'photo-us-2'
    | 'photo-memory-1'
    | 'photo-memory-2'
    | 'photo-favorite';
  caption: string;
  date?: string;
  imageSrc?: string;
  objectPosition?: string;
  rotationDeg: number;
  tapeColor: string;
}

export const SCRAPBOOK_PHOTOS: ScrapbookPhotoItem[] = [
  {
    id: 'photo-mishuu-1',
    caption: 'My favorite face in the whole universe.',
    date: '',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.09.38_AM__7__bbdcd43e.jpeg',
    objectPosition: '50% 52%',
    rotationDeg: -2.2,
    tapeColor: 'rgba(244, 184, 204, 0.72)',
  },
  {
    id: 'photo-us-1',
    caption: 'Somehow, every picture with you feels special.',
    date: '',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.09.38_AM__9__3c7ead79.jpeg',
    objectPosition: '50% 28%',
    rotationDeg: 2.0,
    tapeColor: 'rgba(200, 184, 244, 0.72)',
  },
  {
    id: 'photo-us-2',
    caption: 'A little moment, a very big memory.',
    date: '',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.09.38_AM__8__cb658ae0.jpeg',
    objectPosition: '50% 28%',
    rotationDeg: -1.6,
    tapeColor: 'rgba(246, 214, 139, 0.72)',
  },
  {
    id: 'photo-memory-1',
    caption: 'I wish I could pause days like this.',
    date: '',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.09.38_AM__6__9d39a600.jpeg',
    objectPosition: '50% 48%',
    rotationDeg: 2.3,
    tapeColor: 'rgba(244, 184, 204, 0.72)',
  },
  {
    id: 'photo-memory-2',
    caption: 'You make ordinary moments feel magical.',
    date: '',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_10.09.38_AM__1__97004dc0.jpeg',
    objectPosition: '50% 20%',
    rotationDeg: -2.0,
    tapeColor: 'rgba(200, 184, 244, 0.72)',
  },
  {
    id: 'photo-favorite',
    caption: 'And this one… I just love it. ♡',
    date: '',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.04.58_PM_774bae40.jpeg',
    objectPosition: '50% 28%',
    rotationDeg: 1.5,
    tapeColor: 'rgba(246, 214, 139, 0.75)',
  },
];
