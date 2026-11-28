/**
 * Editable Letter Content for "Little Letters, Just for You"
 *
 * Replace any title or message below with your own words whenever you'd like.
 */

export interface LittleLetterItem {
  id: 'miss-me' | 'need-smile' | 'difficult-day' | 'why-i-love-you';
  title: string;
  salutation: string;
  message: string;
  signOff: string;
  accentColor: string;
}

export const LITTLE_LETTERS: LittleLetterItem[] = [
  {
    id: 'miss-me',
    title: 'Open when you miss me',
    salutation: 'Hey Mishuu,',
    message:
      "Close your eyes for a second and remember I'm always just a message or a call away. No matter how busy the day gets, you're still my favourite thought right in the middle of it. ♡",
    signOff: 'Always yours, Abhinav',
    accentColor: '#F4B8CC',
  },
  {
    id: 'need-smile',
    title: 'Open when you need a smile',
    salutation: 'My sweet girl,',
    message:
      "I hope this little note brings back that soft smile of yours. Whatever kind of day it is, you deserve a gentle, happy moment right now—and I'm always cheering for you.",
    signOff: 'With all my love, Abhinav',
    accentColor: '#C8B8F4',
  },
  {
    id: 'difficult-day',
    title: "Open when you're having a difficult day",
    salutation: 'Dear Mishuu,',
    message:
      "Take a slow breath. You don't have to carry everything all at once, and you never have to go through hard days on your own. I'm right here beside you, always on your team.",
    signOff: 'Here for you, Abhinav',
    accentColor: '#F6D68B',
  },
  {
    id: 'why-i-love-you',
    title: 'Open when you want to know why I love you',
    salutation: 'My favourite person,',
    message:
      'Because with you, everything feels warmer, kinder, and more real. You make ordinary days feel worth looking forward to—simply by being yourself. ♡',
    signOff: 'Endlessly, Abhinav',
    accentColor: '#F4B8CC',
  },
];

export const FINAL_SPECIAL_LETTER = {
  id: 'one-last-thing' as const,
  title: 'One last little thing…',
  salutation: 'For always, Mishuu,',
  message: "Even when this little website ends, my love for you doesn't. ♡",
  signOff: 'Forever yours, Abhinav',
};
