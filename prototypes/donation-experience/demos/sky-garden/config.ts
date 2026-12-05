export const defaults = {
  creatorName: 'blue flyz',
  tagline: 'soft skies, loud games',
  live: true,
  mood: 'bloom',
  brightness: 92,
  sky: '#38bdf8',
  bloom: '#f9a8d4',
  petals: 12,
  hearts: true,
  glass: 92,
  currency: '₹',
  minText: 40,
  minVoice: 150,
  minSound: 30,
  minMedia: 100,
  messageMax: 200,
  ctaLabel: 'SUPPORT',
};

export type SkyGardenSettings = typeof defaults;

const str = (v: unknown, f: string, max = 60) => (typeof v === 'string' && v.trim() ? v.slice(0, max) : f);
const num = (v: unknown, f: number, min: number, max: number) => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : f;
};
const bool = (v: unknown, f: boolean) => (typeof v === 'boolean' ? v : f);
const hex = (v: unknown, f: string) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v) ? v : f);
const mood = (v: unknown, f: string) => (v === 'bloom' || v === 'dusk' || v === 'night' ? v : f);

export function validate(v: any): SkyGardenSettings {
  const s = v ?? {};
  return {
    creatorName: str(s.creatorName, defaults.creatorName, 40),
    tagline: str(s.tagline, defaults.tagline, 60),
    live: bool(s.live, defaults.live),
    mood: mood(s.mood, defaults.mood),
    brightness: num(s.brightness, defaults.brightness, 50, 130),
    sky: hex(s.sky, defaults.sky),
    bloom: hex(s.bloom, defaults.bloom),
    petals: num(s.petals, defaults.petals, 0, 24),
    hearts: bool(s.hearts, defaults.hearts),
    glass: num(s.glass, defaults.glass, 60, 98),
    currency: str(s.currency, defaults.currency, 3),
    minText: num(s.minText, defaults.minText, 1, 100000),
    minVoice: num(s.minVoice, defaults.minVoice, 1, 100000),
    minSound: num(s.minSound, defaults.minSound, 1, 100000),
    minMedia: num(s.minMedia, defaults.minMedia, 1, 100000),
    messageMax: num(s.messageMax, defaults.messageMax, 20, 1000),
    ctaLabel: str(s.ctaLabel, defaults.ctaLabel, 24),
  };
}
