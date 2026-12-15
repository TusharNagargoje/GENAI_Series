/**
 * CENTRAL PHOTO REGISTRY
 * ----------------------
 * How to replace or add photographs later:
 * 1. Drop your image file (.jpg, .png, or .webp) into `src/assets/photos/`.
 * 2. Import it below (just like the existing imports).
 * 3. Swap an existing `src` or append a new item to `GALLERY_PHOTOS`.
 *
 * All images are imported through Vite so they are automatically bundled,
 * hashed, and optimized for production builds.
 */

import sunsetChin from '../assets/photos/sunset-chin.jpg';
import sunsetLaugh from '../assets/photos/sunset-laugh.jpg';
import sunsetSassy from '../assets/photos/sunset-sassy.jpg';
import fishMuralBaddie from '../assets/photos/fish-mural-baddie.jpg';
import bookstoreMirror from '../assets/photos/bookstore-mirror.jpg';
import goldenBusWindow from '../assets/photos/golden-bus-window.jpg';
import artistStudioWall from '../assets/photos/artist-studio-wall.jpg';

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  handwrittenNote: string;
  backNote: string;
  tag: string;
  objectPosition?: string;
  tiltClass: string;
  aspectClass: string;
}

export const HERO_PHOTOS = {
  coverMain: {
    src: sunsetLaugh,
    alt: 'Sampada laughing joyfully by the sea at sunset',
    tag: 'COVER STAR • SUNSET EDITION',
  },
  coverPeekLeft: {
    src: sunsetChin,
    alt: 'Sampada resting her chin on her hand by the ocean at dusk',
    note: 'golden hour + zero effort',
  },
  coverPeekRight: {
    src: sunsetSassy,
    alt: 'Sampada making a candid playful face by the sea',
    note: 'unfiltered Miss Baghu',
  },
};

export const ARTIST_PHOTO = {
  src: artistStudioWall,
  alt: 'Sampada in front of her bedroom wall covered in original paintings and sketches',
  caption: 'Evidence #01: Literally surrounded by her own masterpieces.',
};

export const PROFILE_PHOTO = {
  src: fishMuralBaddie,
  alt: 'Sampada posing in front of a painted fish mural with iconic attitude',
  fallbackSrc: bookstoreMirror,
};

export const GALLERY_PHOTOS: PhotoItem[] = [
  {
    id: 'sunset-laugh',
    src: sunsetLaugh,
    alt: 'Sampada laughing with eyes closed against a pink-gold ocean sunset',
    caption: 'Some people just have that IT factor.',
    handwrittenNote: '10/10 main character lighting',
    backNote: 'Honestly, this smile could probably end arguments before they even start.',
    tag: '01 • COVER ENERGY',
    objectPosition: 'object-center',
    tiltClass: '-rotate-2 md:-rotate-3',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'artist-wall',
    src: artistStudioWall,
    alt: 'Sampada taking a mirror photo in front of her wall of hand-painted portraits and art',
    caption: 'Artist by talent, baddie by default.',
    handwrittenNote: 'look at the wall behind her!!',
    backNote: 'Most people hang posters. Miss Baghu turns her entire wall into an exhibition.',
    tag: '02 • STUDIO PROOF',
    objectPosition: 'object-top',
    tiltClass: 'rotate-2 md:rotate-2',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'fish-mural',
    src: fishMuralBaddie,
    alt: 'Sampada in a yellow kurta standing in front of a hand-painted fish mural',
    caption: 'Warning: Excessive levels of pretty and attitude.',
    handwrittenNote: 'handle with care (seriously)',
    backNote: '90% charm, 10% menace, 100% never boring to talk to.',
    tag: '03 • BADDIE FILE',
    objectPosition: 'object-top',
    tiltClass: '-rotate-1 md:rotate-3',
    aspectClass: 'aspect-square',
  },
  {
    id: 'bookstore-mirror',
    src: bookstoreMirror,
    alt: 'Sampada taking a cool mirror selfie in front of wooden bookshelves',
    caption: 'Too iconic to be ordinary.',
    handwrittenNote: 'aesthetic? effortless.',
    backNote: 'Even a casual bookstore trip somehow turns into an editorial shoot.',
    tag: '04 • EDITORIAL',
    objectPosition: 'object-center',
    tiltClass: 'rotate-1 md:-rotate-2',
    aspectClass: 'aspect-square',
  },
  {
    id: 'sunset-sassy',
    src: sunsetSassy,
    alt: 'Sampada caught mid-expression with a playful dramatic look by the sea',
    caption: 'Miss Baghu being Miss Baghu.',
    handwrittenNote: 'the dramatic side-eye™',
    backNote: 'Whatever story she was telling right here, you already know it had sound effects.',
    tag: '05 • CANDID GOLD',
    objectPosition: 'object-center',
    tiltClass: '-rotate-2 md:rotate-1',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'golden-bus',
    src: goldenBusWindow,
    alt: 'Sampada sitting by a sunlit bus window in an oversized white floral hoodie',
    caption: 'Quiet moments that still look like a movie scene.',
    handwrittenNote: 'indie film frame',
    backNote: 'Proof that even a random evening commute looks cinematic when you are the main character.',
    tag: '06 • FILM FRAME',
    objectPosition: 'object-center',
    tiltClass: 'rotate-2 md:-rotate-3',
    aspectClass: 'aspect-square',
  },
  {
    id: 'sunset-chin',
    src: sunsetChin,
    alt: 'Sampada resting her chin on her hand watching the sunset horizon',
    caption: 'Soft, thoughtful, and still plotting chaos.',
    handwrittenNote: 'rare peaceful mode',
    backNote: 'Don’t be fooled by the calm sunset pose — a joke is loading in 3... 2... 1...',
    tag: '07 • DUSK EDITION',
    objectPosition: 'object-center',
    tiltClass: '-rotate-1 md:rotate-2',
    aspectClass: 'aspect-[3/4]',
  },
];
