import { assetPath } from '@/lib/paths';
export const palettes = {
  lime: { name: 'Obsidian & Lime', bg: '#111310', surface: '#1D211C', accent: '#C5F467', text: '#F0F2E9', muted: '#777F70' },
  coral: { name: 'Ink & Coral', bg: '#161619', surface: '#242428', accent: '#FF705D', text: '#F5F0E8', muted: '#909096' },
  ice: { name: 'Midnight & Ice', bg: '#10151F', surface: '#1C2635', accent: '#9CD8F5', text: '#E8EDF4', muted: '#7C8A9E' },
  lavender: { name: 'Charcoal & Lavender', bg: '#18171C', surface: '#28252E', accent: '#C4AFF5', text: '#F2EEF7', muted: '#948D9F' },
  amber: { name: 'Carbon & Amber', bg: '#151515', surface: '#272522', accent: '#FFBF69', text: '#F5EDE2', muted: '#938A7D' },
};
export type Interaction = 'Text' | 'Voice' | 'HyperSound' | 'Media';
export const types: Interaction[] = ['Text', 'Voice', 'HyperSound', 'Media'];
export type Config = { palette: keyof typeof palettes; name: string; tagline: string; background: string; avatar: string; opacity: number; radius: number; accent: string; enabled: Interaction[]; minimum: number; motion: 'full' | 'subtle' | 'none'; outcome: 'success' | 'failed' | 'cancelled' };
export const defaultConfig: Config = { palette: 'lime', name: 'Blue FlyZ', tagline: 'Good games. Better company.', background: assetPath('/assets/creator-room.webp'), avatar: assetPath('/assets/avatar.svg'), opacity: 100, radius: 16, accent: '', enabled: types, minimum: 50, motion: 'full', outcome: 'success' };
export const currencies = [ { code: 'INR', symbol: '₹', name: 'Indian Rupee', base: 50 }, { code: 'USD', symbol: '$', name: 'US Dollar', base: 1 }, { code: 'EUR', symbol: '€', name: 'Euro', base: 1 }, { code: 'GBP', symbol: '£', name: 'British Pound', base: 1 } ];
export const sounds = [
  { id:'clutch', title:'Clutch bell', category:'Creator', note:'A win worth ringing in.', duration:'1.6s', file:assetPath('/assets/clutch.wav'), art:assetPath('/assets/sound-clutch.svg') },
  { id:'gg', title:'GG, well played', category:'Platform', note:'The perfect sign-off.', duration:'1.4s', file:assetPath('/assets/gg.wav'), art:assetPath('/assets/sound-gg.svg') },
  { id:'level', title:'Level up', category:'Platform', note:'A little extra momentum.', duration:'1.2s', file:assetPath('/assets/level.wav'), art:assetPath('/assets/sound-level.svg') },
  { id:'oops', title:'Plot twist', category:'Creator', note:'Nobody saw that coming.', duration:'1.8s', file:assetPath('/assets/oops.wav'), art:assetPath('/assets/sound-oops.svg') },
];
export function readableInk(hex: string) { const c = hex.slice(1).match(/.{2}/g)?.map(v => {const n=parseInt(v,16)/255; return n <= .04045 ? n/12.92 : ((n+.055)/1.055)**2.4;}) || [1,1,1]; return .2126*c[0]+.7152*c[1]+.0722*c[2] > .179 ? '#111310' : '#ffffff'; }
export function safeConfig(raw: Partial<Config>): Config {
  const p = raw.palette && raw.palette in palettes ? raw.palette : 'lime';
  const enabled = Array.isArray(raw.enabled) ? types.filter(t=>raw.enabled!.includes(t)) : types;
  return { ...defaultConfig, palette:p, name:typeof raw.name==='string'?raw.name.slice(0,40):defaultConfig.name, tagline:typeof raw.tagline==='string'?raw.tagline.slice(0,100):defaultConfig.tagline, background:typeof raw.background==='string' && (raw.background.startsWith(assetPath('/assets/'))||raw.background.startsWith('data:image/'))?raw.background:defaultConfig.background, avatar:typeof raw.avatar==='string' && (raw.avatar.startsWith(assetPath('/assets/'))||raw.avatar.startsWith('data:image/'))?raw.avatar:defaultConfig.avatar, opacity:Math.max(85, Math.min(100, Number(raw.opacity)||100)), radius:Math.max(0,Math.min(28,Number(raw.radius)||0)), accent:/^#[0-9a-f]{6}$/i.test(raw.accent||'')?raw.accent!:'', enabled:enabled.length?enabled:['Text'], minimum:Math.max(1,Math.min(10000,Number(raw.minimum)||50)), motion:['full','subtle','none'].includes(raw.motion||'')?raw.motion!:'full', outcome:['success','failed','cancelled'].includes(raw.outcome||'')?raw.outcome!:'success' };
}

export const configStorageKey = 'hyperchat:donation-preview:v1';
export function readConfig(value:unknown):Config { return safeConfig(value && typeof value==='object' ? value as Partial<Config> : {}); }
