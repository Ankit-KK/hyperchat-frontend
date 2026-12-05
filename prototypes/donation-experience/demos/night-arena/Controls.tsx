import { validate } from './config';

export default function Controls({ settings, update }: { settings: Record<string, unknown>; update: (key: string, value: string | number | boolean) => void }) {
  const s = validate(settings);
  return (
    <div className="space-y-4">
      <label className="block text-sm font-semibold">Creator name
        <input className="mt-1 w-full rounded border px-2 py-1" value={s.creatorName} maxLength={40} onChange={e => update('creatorName', e.target.value)} />
      </label>
      <label className="block text-sm font-semibold">Tagline
        <input className="mt-1 w-full rounded border px-2 py-1" value={s.tagline} maxLength={60} onChange={e => update('tagline', e.target.value)} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-semibold">Primary accent
          <input className="mt-1 h-9 w-full rounded border" type="color" value={s.primary} onChange={e => update('primary', e.target.value)} />
        </label>
        <label className="block text-sm font-semibold">Secondary accent
          <input className="mt-1 h-9 w-full rounded border" type="color" value={s.secondary} onChange={e => update('secondary', e.target.value)} />
        </label>
      </div>
      <label className="block text-sm font-semibold">Glow intensity: {s.glow}%
        <input className="mt-1 w-full" type="range" min={0} max={100} step={1} value={s.glow} onChange={e => update('glow', Number(e.target.value))} />
      </label>
      <label className="block text-sm font-semibold">Sparks: {s.sparks}
        <input className="mt-1 w-full" type="range" min={0} max={24} step={1} value={s.sparks} onChange={e => update('sparks', Number(e.target.value))} />
      </label>
      <label className="block text-sm font-semibold">Card width: {s.cardWidth}px
        <input className="mt-1 w-full" type="range" min={380} max={500} step={4} value={s.cardWidth} onChange={e => update('cardWidth', Number(e.target.value))} />
      </label>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={s.grid} onChange={e => update('grid', e.target.checked)} /> Perspective grid floor
      </label>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={s.live} onChange={e => update('live', e.target.checked)} /> LIVE badge
      </label>
      <label className="block text-sm font-semibold">Currency symbol
        <input className="mt-1 w-full rounded border px-2 py-1" value={s.currency} maxLength={3} onChange={e => update('currency', e.target.value)} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-semibold">Min text
          <input className="mt-1 w-full rounded border px-2 py-1" type="number" min={1} value={s.minText} onChange={e => update('minText', Number(e.target.value))} />
        </label>
        <label className="block text-sm font-semibold">Min voice
          <input className="mt-1 w-full rounded border px-2 py-1" type="number" min={1} value={s.minVoice} onChange={e => update('minVoice', Number(e.target.value))} />
        </label>
        <label className="block text-sm font-semibold">Min sound
          <input className="mt-1 w-full rounded border px-2 py-1" type="number" min={1} value={s.minSound} onChange={e => update('minSound', Number(e.target.value))} />
        </label>
        <label className="block text-sm font-semibold">Min media
          <input className="mt-1 w-full rounded border px-2 py-1" type="number" min={1} value={s.minMedia} onChange={e => update('minMedia', Number(e.target.value))} />
        </label>
      </div>
      <label className="block text-sm font-semibold">Message limit
        <input className="mt-1 w-full rounded border px-2 py-1" type="number" min={20} max={1000} value={s.messageMax} onChange={e => update('messageMax', Number(e.target.value))} />
      </label>
      <label className="block text-sm font-semibold">Button label
        <input className="mt-1 w-full rounded border px-2 py-1" value={s.ctaLabel} maxLength={24} onChange={e => update('ctaLabel', e.target.value)} />
      </label>
    </div>
  );
}
