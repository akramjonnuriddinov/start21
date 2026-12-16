import {
  Bitcoin,
  Cat,
  Dog,
  Earth,
  Fish,
  HeartHandshake,
  Languages,
  Leaf,
  Medal,
  Megaphone,
  Moon,
  Mountain,
  Plane,
  Rocket,
  Shirt,
  Soup,
  Sparkles,
  Sun,
  Trophy,
  Umbrella,
  UtensilsCrossed,
  Waves,
  Wheat,
} from '@lucide/vue'
import raw from './words.json'
import level4 from './definitions.json'
import b1 from './destination.json'

export interface Word {
  id: string
  term: string
  partOfSpeech: string
  translationUz: string
  definitionEn: string
  theme: string
  /** Destination B1: which part of the unit the word is from */
  section?: string
}

/** Full class strings so Tailwind can see them. */
export interface ThemeStyle {
  icon: typeof Dog
  text: string
  bg: string
  tint: string
  border: string
  bar: string
  btn: string
}

export type ThemeGroup = 'bank' | 'level4' | 'b1'

export interface Theme extends ThemeStyle {
  id: string
  title: string
  short: string
  group: ThemeGroup
  /** Level 4 book lesson number (shown instead of the icon) */
  lesson?: number
  /** Destination B1 unit number */
  unit?: number
  /** Number shown in the badge instead of the icon, and what it counts */
  num?: number
  numLabel?: string
  /** Uzbek title (Destination B1) */
  subtitle?: string
  words: Word[]
}

const STYLE: Record<string, ThemeStyle & { short: string }> = {
  'beautiful-natural-places': {
    short: 'Natural places',
    icon: Mountain,
    text: 'text-leaf-dark',
    bg: 'bg-leaf',
    tint: 'bg-leaf-tint',
    border: 'border-leaf',
    bar: 'bg-leaf',
    btn: 'btn-leaf',
  },
  'japanese-kimono': {
    short: 'Japanese kimono',
    icon: Shirt,
    text: 'text-cherry-dark',
    bg: 'bg-cherry',
    tint: 'bg-cherry-tint',
    border: 'border-cherry',
    bar: 'bg-cherry',
    btn: 'btn-cherry',
  },
  'interesting-dining-manners': {
    short: 'Dining manners',
    icon: UtensilsCrossed,
    text: 'text-sun-dark',
    bg: 'bg-sun',
    tint: 'bg-sun-tint',
    border: 'border-sun',
    bar: 'bg-sun',
    btn: 'btn-wave',
  },
  'dogs-our-loyal-friends': {
    short: 'Dogs',
    icon: Dog,
    text: 'text-wave-dark',
    bg: 'bg-wave',
    tint: 'bg-wave-tint',
    border: 'border-wave',
    bar: 'bg-wave',
    btn: 'btn-wave',
  },
  'world-natural-wonders': {
    short: 'Natural wonders',
    icon: Earth,
    text: 'text-plum-dark',
    bg: 'bg-plum',
    tint: 'bg-plum-tint',
    border: 'border-plum',
    bar: 'bg-plum',
    btn: 'btn-plum',
  },
  'traditional-marriage-customs': {
    short: 'Marriage customs',
    icon: HeartHandshake,
    text: 'text-fox-dark',
    bg: 'bg-fox',
    tint: 'bg-sun-tint',
    border: 'border-fox',
    bar: 'bg-fox',
    btn: 'btn-cherry',
  },
  'summer-solstice': {
    short: 'Summer solstice',
    icon: Sun,
    text: 'text-rose-dark',
    bg: 'bg-rose',
    tint: 'bg-rose-tint',
    border: 'border-rose',
    bar: 'bg-rose',
    btn: 'btn-cherry',
  },
  bitcoin: {
    short: 'Bitcoin',
    icon: Bitcoin,
    text: 'text-teal-dark',
    bg: 'bg-teal',
    tint: 'bg-teal-tint',
    border: 'border-teal',
    bar: 'bg-teal',
    btn: 'btn-leaf',
  },
  'unusual-foods-and-brexit': {
    short: 'Unusual foods · Brexit',
    icon: Fish,
    text: 'text-cherry-dark',
    bg: 'bg-cherry',
    tint: 'bg-cherry-tint',
    border: 'border-cherry',
    bar: 'bg-cherry',
    btn: 'btn-cherry',
  },
  'history-of-time-and-cats': {
    short: 'Time · Cats',
    icon: Cat,
    text: 'text-sun-dark',
    bg: 'bg-sun',
    tint: 'bg-sun-tint',
    border: 'border-sun',
    bar: 'bg-sun',
    btn: 'btn-wave',
  },
  'farmers-using-ai-and-warning-labels': {
    short: 'AI farming · Labels',
    icon: Wheat,
    text: 'text-leaf-dark',
    bg: 'bg-leaf',
    tint: 'bg-leaf-tint',
    border: 'border-leaf',
    bar: 'bg-leaf',
    btn: 'btn-leaf',
  },
  'deep-ocean': {
    short: 'Deep ocean',
    icon: Waves,
    text: 'text-wave-dark',
    bg: 'bg-wave',
    tint: 'bg-wave-tint',
    border: 'border-wave',
    bar: 'bg-wave',
    btn: 'btn-wave',
  },
  'climate-change-lunar-storage': {
    short: 'Climate · Lunar storage',
    icon: Moon,
    text: 'text-teal-dark',
    bg: 'bg-teal',
    tint: 'bg-teal-tint',
    border: 'border-teal',
    bar: 'bg-teal',
    btn: 'btn-leaf',
  },
  'trump-rally-and-tokyo-fish-market': {
    short: 'Trump rally · Tokyo',
    icon: Megaphone,
    text: 'text-fox-dark',
    bg: 'bg-fox',
    tint: 'bg-sun-tint',
    border: 'border-fox',
    bar: 'bg-fox',
    btn: 'btn-cherry',
  },
  'workations-bird-flu-starship': {
    short: 'Workations · Starship',
    icon: Rocket,
    text: 'text-plum-dark',
    bg: 'bg-plum',
    tint: 'bg-plum-tint',
    border: 'border-plum',
    bar: 'bg-plum',
    btn: 'btn-plum',
  },
  'safe-in-lake-rain-repair-rules': {
    short: 'Lake safe · Rain',
    icon: Umbrella,
    text: 'text-teal-dark',
    bg: 'bg-teal',
    tint: 'bg-teal-tint',
    border: 'border-teal',
    bar: 'bg-teal',
    btn: 'btn-leaf',
  },
  'northern-lights-mt-fuji-ev-tariffs': {
    short: 'Northern lights · Mt Fuji',
    icon: Sparkles,
    text: 'text-rose-dark',
    bg: 'bg-rose',
    tint: 'bg-rose-tint',
    border: 'border-rose',
    bar: 'bg-rose',
    btn: 'btn-cherry',
  },
  canada: {
    short: 'Canada',
    icon: Leaf,
    text: 'text-cherry-dark',
    bg: 'bg-cherry',
    tint: 'bg-cherry-tint',
    border: 'border-cherry',
    bar: 'bg-cherry',
    btn: 'btn-cherry',
  },
  'south-american-cuisine': {
    short: 'South American food',
    icon: Soup,
    text: 'text-sun-dark',
    bg: 'bg-sun',
    tint: 'bg-sun-tint',
    border: 'border-sun',
    bar: 'bg-sun',
    btn: 'btn-wave',
  },
  'afraid-of-flying': {
    short: 'Flying',
    icon: Plane,
    text: 'text-wave-dark',
    bg: 'bg-wave',
    tint: 'bg-wave-tint',
    border: 'border-wave',
    bar: 'bg-wave',
    btn: 'btn-wave',
  },
  'olympics-and-thanksgiving': {
    short: 'Olympics · Thanksgiving',
    icon: Medal,
    text: 'text-fox-dark',
    bg: 'bg-fox',
    tint: 'bg-sun-tint',
    border: 'border-fox',
    bar: 'bg-fox',
    btn: 'btn-cherry',
  },
  'learning-english-and-europe': {
    short: 'English · Europe',
    icon: Languages,
    text: 'text-plum-dark',
    bg: 'bg-plum',
    tint: 'bg-plum-tint',
    border: 'border-plum',
    bar: 'bg-plum',
    btn: 'btn-plum',
  },
  'koalas-odd-jobs-euro-2024': {
    short: 'Koalas · Odd jobs · Euro',
    icon: Trophy,
    text: 'text-leaf-dark',
    bg: 'bg-leaf',
    tint: 'bg-leaf-tint',
    border: 'border-leaf',
    bar: 'bg-leaf',
    btn: 'btn-leaf',
  },
}

const FALLBACK = STYLE['dogs-our-loyal-friends']!

const BANK: Theme[] = raw.themes.map((t) => {
  const style = STYLE[t.id] ?? { ...FALLBACK, short: t.title }
  return {
    ...style,
    id: t.id,
    title: t.title,
    group: 'bank',
    words: t.words.map((w) => ({ ...w, theme: t.id })),
  }
})

// Level 4 lessons and B1 units cycle through the eight topic colours (one topic each)
const CYCLE = Object.values(STYLE).slice(0, 8)
const LEVEL4: Theme[] = level4.themes.map((t, i) => ({
  ...CYCLE[i % CYCLE.length]!,
  short: `Level 4 · Lesson ${t.lesson}`,
  id: t.id,
  title: t.title,
  group: 'level4',
  lesson: t.lesson,
  num: t.lesson,
  numLabel: 'Lesson',
  words: t.words.map((w) => ({ ...w, theme: t.id })),
}))

const B1: Theme[] = b1.themes.map((t, i) => ({
  ...CYCLE[(i + 3) % CYCLE.length]!,
  short: `Destination B1 · Unit ${t.unit}`,
  id: t.id,
  title: t.title,
  subtitle: t.titleUz,
  group: 'b1',
  unit: t.unit,
  num: t.unit,
  numLabel: 'Unit',
  words: t.words.map((w) => ({ ...w, theme: t.id })),
}))

/** Destination B1 unit sections, in book order. */
export const SECTIONS: Record<string, string> = {
  topic: 'Topic vocabulary',
  phrasal: 'Phrasal verbs',
  prep: 'Prepositional phrases',
  formation: 'Word formation',
  patterns: 'Word patterns',
}

export const THEMES: Theme[] = [...BANK, ...LEVEL4, ...B1]
export const GROUPS: { id: ThemeGroup; title: string; subtitle: string; themes: Theme[] }[] = [
  { id: 'bank', title: 'Topics', subtitle: 'Vocabulary from the reading topics', themes: BANK },
  { id: 'level4', title: 'Level 4 · Daily definitions', subtitle: '12 words to define for each book lesson', themes: LEVEL4 },
  { id: 'b1', title: 'Destination B1', subtitle: 'Vocabulary units, English → Uzbek', themes: B1 },
]

export const ALL_WORDS: Word[] = THEMES.flatMap((t) => t.words)

export const findTheme = (id: string) => THEMES.find((t) => t.id === id)

/** "noun/verb" → "n / v" style short labels */
const POS: Record<string, string> = {
  'phrasal verb': 'phr v',
  noun: 'n',
  verb: 'v',
  adjective: 'adj',
  adverb: 'adv',
  phrase: 'phr',
  preposition: 'prep',
}
export function posShort(pos: string) {
  return pos
    .split('/')
    .map((p) => POS[p.trim()] ?? p.trim().split(' ').map((x) => POS[x] ?? x).join(' '))
    .join(' / ')
}

/** Uses the browser's built-in English voice. */
export function speak(text: string, rate = 0.9) {
  if (typeof speechSynthesis === 'undefined') return
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = rate
  const voice = speechSynthesis.getVoices().find((v) => v.lang === 'en-US' && v.localService) ??
    speechSynthesis.getVoices().find((v) => v.lang.startsWith('en'))
  if (voice) u.voice = voice
  speechSynthesis.speak(u)
}

export function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j]!, r[i]!]
  }
  return r
}

/** Topic words live under /words, Level 4 lessons under /definitions, Destination B1 under /destination. */
const BASE: Record<ThemeGroup, string> = { bank: '/words', level4: '/definitions', b1: '/destination' }
export const basePath = (t: Pick<Theme, 'group'>) => BASE[t.group]
