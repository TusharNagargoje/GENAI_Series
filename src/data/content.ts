export const BIRTHDAY_LETTER_PARAGRAPHS = [
  'Happy Birthday, Miss Baghu!',
  "I genuinely hope this year brings you everything you've been wishing for, and maybe a few unexpected things that turn out even better.",
  "I'm really glad we crossed paths. It's funny how some people become such a comfortable part of your routine without even trying. From our first meeting in December, watching a movie together and having fun, to all our random conversations and video calls, I'm glad we've made these little memories.",
  "And honestly, one thing I really like about our video calls is how even the silences never feel awkward. We can be talking about absolutely everything or saying absolutely nothing, and somehow it's still comfortable. That's a pretty rare kind of connection.",
  'Keep painting, creating, being unapologetically yourself, and making everything around you a little more interesting.',
  'Stay the talented artist, the confident baddie, and the slightly dramatic Miss Baghu that you are.',
  'Have the most beautiful birthday. You deserve all the happiness, good surprises, success, and cake.',
  "P.S. Don't let all this appreciation get to your head. Your attitude is already doing enough. 😂❤️",
];

export const LETTER_SIGNATURE = {
  line1: 'Made with a little extra effort, just for you.',
  line2: '— Your favourite person to annoy.',
};

export interface DecemberFrame {
  id: string;
  frameNumber: string;
  label: string;
  title: string;
  description: string;
  doodleType: 'ticket' | 'cinema' | 'laughter' | 'silence';
}

export const DECEMBER_TIMELINE: DecemberFrame[] = [
  {
    id: 'dec-01',
    frameNumber: 'DEC // 01',
    label: 'SCENE ONE',
    title: 'First Meeting in December',
    description:
      'No overthinking, no big script — just finally meeting in person and realizing the vibe was instantly easy.',
    doodleType: 'ticket',
  },
  {
    id: 'dec-02',
    frameNumber: 'DEC // 02',
    label: 'SCENE TWO',
    title: 'Watching a Movie Together',
    description:
      'A movie screen in front of us, snacks somewhere nearby, and turning a simple plan into a genuinely good time.',
    doodleType: 'cinema',
  },
  {
    id: 'dec-03',
    frameNumber: 'DEC // 03',
    label: 'SCENE THREE',
    title: 'Laughing a Little Too Much',
    description:
      'All the little moments, random commentary, and effortless fun that made the whole day fly by.',
    doodleType: 'laughter',
  },
  {
    id: 'dec-04',
    frameNumber: 'DEC // 04',
    label: 'SCENE FOUR',
    title: 'Zero Awkward Silences',
    description:
      'From that day to endless video calls — talking about everything, or saying nothing at all, and still feeling completely comfortable.',
    doodleType: 'silence',
  },
];

export interface StudioPalette {
  id: string;
  name: string;
  subtitle: string;
  swatch: string;
  bgClass: string;
  bgHex: string;
  accentHex: string;
  splashOne: string;
  splashTwo: string;
  isDark: boolean;
}

export const STUDIO_PALETTES: StudioPalette[] = [
  {
    id: 'cherry-velvet',
    name: 'Cherry Editorial',
    subtitle: 'Bold, dramatic, slightly dangerous',
    swatch: '#6B0F24',
    bgClass: 'bg-[#FAF5EF]',
    bgHex: '#FAF5EF',
    accentHex: '#6B0F24',
    splashOne: 'rgba(107, 15, 36, 0.16)',
    splashTwo: 'rgba(200, 138, 148, 0.28)',
    isDark: false,
  },
  {
    id: 'dusty-rose',
    name: 'Dusty Rose Gouache',
    subtitle: 'Soft romance, sharp attitude',
    swatch: '#C88A94',
    bgClass: 'bg-[#F7E8EA]',
    bgHex: '#F7E8EA',
    accentHex: '#8C1630',
    splashOne: 'rgba(200, 138, 148, 0.34)',
    splashTwo: 'rgba(201, 164, 92, 0.24)',
    isDark: false,
  },
  {
    id: 'metallic-ochre',
    name: 'Sunset Gold',
    subtitle: 'Golden hour brush energy',
    swatch: '#C9A45C',
    bgClass: 'bg-[#FBF3E4]',
    bgHex: '#FBF3E4',
    accentHex: '#9A6F26',
    splashOne: 'rgba(201, 164, 92, 0.28)',
    splashTwo: 'rgba(107, 15, 36, 0.14)',
    isDark: false,
  },
  {
    id: 'midnight-studio',
    name: 'Midnight Ink',
    subtitle: 'Late-night painting sessions',
    swatch: '#1A1416',
    bgClass: 'bg-[#191315]',
    bgHex: '#191315',
    accentHex: '#E5CA8C',
    splashOne: 'rgba(140, 22, 48, 0.36)',
    splashTwo: 'rgba(201, 164, 92, 0.22)',
    isDark: true,
  },
  {
    id: 'burgundy-wine',
    name: 'Deep Burgundy',
    subtitle: 'Pure Miss Baghu main character mode',
    swatch: '#4A0817',
    bgClass: 'bg-[#3C0916]',
    bgHex: '#3C0916',
    accentHex: '#F5DDE0',
    splashOne: 'rgba(245, 221, 224, 0.14)',
    splashTwo: 'rgba(201, 164, 92, 0.26)',
    isDark: true,
  },
];

export interface CharacterStat {
  label: string;
  value: string;
  fillPercent: number;
  highlight?: boolean;
}

export const CHARACTER_STATS: CharacterStat[] = [
  { label: 'Main character energy', value: '100/100', fillPercent: 100, highlight: true },
  { label: 'Artistic talent', value: '100/100', fillPercent: 100, highlight: true },
  { label: 'Attitude', value: 'Beyond measurable limits', fillPercent: 98 },
  { label: 'Cuteness', value: 'Classified information', fillPercent: 95 },
  { label: 'Chaos level', value: 'Depends on the day', fillPercent: 84 },
  { label: 'Ability to make people smile', value: 'Dangerously high', fillPercent: 99, highlight: true },
];

export const CHARACTER_DESCRIPTION =
  'An artist with a creative soul, a confident personality, an unpredictable sense of humour, and a talent for making ordinary moments memorable. Handle with care. May occasionally bite.';

export interface WishCard {
  id: number;
  text: string;
  tag: string;
  sticker: string;
}

export const UNIVERSE_WISHES: WishCard[] = [
  { id: 1, text: 'More beautiful sunsets.', tag: 'WISH 01', sticker: 'Golden skies' },
  { id: 2, text: 'Endless creative inspiration.', tag: 'WISH 02', sticker: 'Full muse mode' },
  { id: 3, text: "Paintings you're incredibly proud of.", tag: 'WISH 03', sticker: 'Gallery worthy' },
  { id: 4, text: 'Opportunities that excite you.', tag: 'WISH 04', sticker: 'Big chapters' },
  { id: 5, text: 'People who genuinely appreciate you.', tag: 'WISH 05', sticker: 'Real ones only' },
  { id: 6, text: 'Adventures worth remembering.', tag: 'WISH 06', sticker: 'Zero boring days' },
  { id: 7, text: 'Peace on difficult days.', tag: 'WISH 07', sticker: 'Soft landings' },
  { id: 8, text: 'Lots of laughter and unexpected happiness.', tag: 'WISH 08', sticker: 'Always smiling' },
];

export const SURPRISE_MESSAGE = {
  headline: 'YOU ARE SOMEONE WORTH CELEBRATING, SAMPADA.',
  body: [
    'Never stop being curious, creative, bold, and unapologetically yourself.',
    "Here's to another year of beautiful art, ridiculous conversations, spontaneous plans, and memories we haven't made yet.",
  ],
  closing: 'HAPPY BIRTHDAY, MISS BAGHU!',
};

export const SECTIONS_META = [
  { id: 'hero', label: 'Cover' },
  { id: 'era', label: 'Main Era' },
  { id: 'letter', label: 'The Letter' },
  { id: 'december', label: 'December' },
  { id: 'artist', label: 'Studio' },
  { id: 'profile', label: 'Profile' },
  { id: 'wishes', label: 'Wishes' },
  { id: 'surprise', label: 'Surprise' },
];
