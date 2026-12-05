'use client';

import type { ControlsProps } from '../types';

export default function CreatorControls({ settings, update }: ControlsProps) {
  return (
    <fieldset>
      <legend>Creator and pricing</legend>
      <label>Creator name
        <input value={String(settings.creator)} maxLength={40}
          onChange={event => update('creator', event.target.value)} />
      </label>
      <label>Tagline
        <input value={String(settings.tagline)} maxLength={100}
          onChange={event => update('tagline', event.target.value)} />
      </label>
      <label>Minimum amount <output>₹{settings.minimum}</output>
        <input type="range" min={10} max={2000} step={10} value={Number(settings.minimum)}
          onChange={event => update('minimum', event.target.valueAsNumber)} />
      </label>
    </fieldset>
  );
}
