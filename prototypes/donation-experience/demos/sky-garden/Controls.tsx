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
      <label className="block text-sm font-semibold">Mood
        <select className="mt-1 w-full rounded border px-2 py-1" value={s.mood} onChange={e => update('mood', e.target.value)}>
          <option value="bloom">Bloom (daylight)</option>
          <option value="dusk">Dusk (blue hour)</option>
          <option value="night">Night</option>
        </select>
      </label>
      <label className="block text-sm font-semibold">Background brightness: {s.brightness}%
        <input className="mt-1 w-full" type="range" min={50} max={130} step={1} value={s.brightness} onChange={e => update('brightness', Number(e.target.value))} />
      </label>
      <label className="block text-sm font-semibold">Card glass: {s.glass}%
        <input className="mt-1 w-full" type="range" min={60} max={98} step={1} value={s.glass} onChange={e => update('glass', Number(e.target.value))} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-semibold">Sky accent
          <input className="mt-1 h-9 w-full rounded border" type="color" value={s.sky} onChange={e => update('sky', e.target.value)} />
        </label>
        <label className="block text-sm font-semibold">Bloom accent
          <input className="mt-1 h-9 w-full rounded border" type="color" value={s.bloom} onChange={e => update('bloom', e.target.value)} />
        </label>
      </div>
      <label className="block text-sm font-semibold">Falling petals: {s.petals}
        <input className="mt-1 w-full" type="range" min={0} max={24} step={1} value={s.petals} onChange={e => update('petals', Number(e.target.value))} />
      </label>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={s.hearts} onChange={e => update('hearts', e.target.checked)} /> Floating hearts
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
