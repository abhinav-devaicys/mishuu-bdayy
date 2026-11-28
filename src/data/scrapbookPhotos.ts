/**
 * Editable Photo Slots for "Our Little Photo Scrapbook"
 *
 * To add your real photos later:
 * 1. Import your photo at the top of this file (e.g. `import mishuu1 from '../assets/mishuu-1.jpg';`)
 *    or place it in `public/photos/` and set `imageSrc: '/photos/mishuu-1.jpg'`.
 * 2. Update `caption` and optional `date` (leave `date` empty if you prefer no date).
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
  rotationDeg: number;
  tapeColor: string;
}

export const SCRAPBOOK_PHOTOS: ScrapbookPhotoItem[] = [
  {
    id: 'photo-mishuu-1',
    caption: 'My favorite face in the whole universe.',
    date: '',
    imageSrc: '',
    rotationDeg: -2.2,
    tapeColor: 'rgba(244, 184, 204, 0.72)',
  },
  {
    id: 'photo-us-1',
    caption: 'Somehow, every picture with you feels special.',
    date: '',
    imageSrc: '',
    rotationDeg: 2.0,
    tapeColor: 'rgba(200, 184, 244, 0.72)',
  },
  {
    id: 'photo-us-2',
    caption: 'A little moment, a very big memory.',
    date: '',
    imageSrc: '',
    rotationDeg: -1.6,
    tapeColor: 'rgba(246, 214, 139, 0.72)',
  },
  {
    id: 'photo-memory-1',
    caption: 'I wish I could pause days like this.',
    date: '',
    imageSrc: '',
    rotationDeg: 2.3,
    tapeColor: 'rgba(244, 184, 204, 0.72)',
  },
  {
    id: 'photo-memory-2',
    caption: 'You make ordinary moments feel magical.',
    date: '',
    imageSrc: '',
    rotationDeg: -2.0,
    tapeColor: 'rgba(200, 184, 244, 0.72)',
  },
  {
    id: 'photo-favorite',
    caption: 'And this one… I just love it. ♡',
    date: '',
    imageSrc: '',
    rotationDeg: 1.5,
    tapeColor: 'rgba(246, 214, 139, 0.75)',
  },
];
