/**
 * Memory Cards for "It Was Always the Little Things"
 */

export type KeepsakeCardReaction =
  | 'shy-peek'
  | 'warm-blush'
  | 'ear-tilt'
  | 'happy-glow'
  | 'heart-eyes';

export interface LittleThingMemoryCard {
  id: number;
  indexLabel: string;
  text: string;
  kittyReaction: KeepsakeCardReaction;
}

export const LITTLE_THINGS_CARDS: LittleThingMemoryCard[] = [
  {
    id: 1,
    indexLabel: '01',
    text: "The little way you smile shyly, even when you're trying not to.",
    kittyReaction: 'shy-peek',
  },
  {
    id: 2,
    indexLabel: '02',
    text: 'That one moment when you listened to me and made me feel like my feelings mattered.',
    kittyReaction: 'warm-blush',
  },
  {
    id: 3,
    indexLabel: '03',
    text: 'Your cute baby voice and your childish little side that I secretly adore.',
    kittyReaction: 'ear-tilt',
  },
  {
    id: 4,
    indexLabel: '04',
    text: 'The way you make me feel loved, understood, and safe enough to be completely myself.',
    kittyReaction: 'happy-glow',
  },
  {
    id: 5,
    indexLabel: '05',
    text: 'And all those tiny things you probably don’t even notice…',
    kittyReaction: 'heart-eyes',
  },
];

export const LITTLE_THINGS_FINAL_LINES = [
  'It wasn’t just one big moment, Mishuu.',
  'It was all the little things.',
  'And somehow, without even trying…',
  'you became my favourite person. ♡',
] as const;
