export const defaults = {
  creatorName: 'BLUE FLYZ',
  tagline: 'enter the arena',
  live: true,
  primary: '#38bdf8',
  secondary: '#e11d48',
  grid: true,
  glow: 60,
  sparks: 12,
  cardWidth: 440,
  currency: '₹',
  minText: 40,
  minVoice: 150,
  minSound: 30,
  minMedia: 100,
  messageMax: 200,
  ctaLabel: 'SUPPORT',
};

export type NightArenaSettings = typeof defaults;

const str = (v: unknown, f: string, max = 60) => (typeof v === 'string' && v.trim() ? v.slice(0, max) : f);
const num = (v: unknown, f: number, min: number, max: number) => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : f;
};
const bool = (v: unknown, f: boolean) => (typeof v === 'boolean' ? v : f);
const hex = (v: unknown, f: string) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v) ? v : f);

export function validate(v: any): NightArenaSettings {
  const s = v ?? {};
  return {
    creatorName: str(s.creatorName, defaults.creatorName, 40),
    tagline: str(s.tagline, defaults.tagline, 60),
    live: bool(s.live, defaults.live),
    primary: hex(s.primary, defaults.primary),
    secondary: hex(s.secondary, defaults.secondary),
    grid: bool(s.grid, defaults.grid),
    glow: num(s.glow, defaults.glow, 0, 100),
    sparks: num(s.sparks, defaults.sparks, 0, 24),
    cardWidth: num(s.cardWidth, defaults.cardWidth, 380, 500),
    currency: str(s.currency, defaults.currency, 3),
    minText: num(s.minText, defaults.minText, 1, 100000),
    minVoice: num(s.minVoice, defaults.minVoice, 1, 100000),
    minSound: num(s.minSound, defaults.minSound, 1, 100000),
    minMedia: num(s.minMedia, defaults.minMedia, 1, 100000),
    messageMax: num(s.messageMax, defaults.messageMax, 20, 1000),
    ctaLabel: str(s.ctaLabel, defaults.ctaLabel, 24),
  };
}
