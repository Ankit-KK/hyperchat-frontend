'use client';
import type { ControlsProps } from '../types';
/** Every new control should update a key from config.ts; never hard-code the iframe. */
export default function StarterControls({settings,update}:ControlsProps){return <fieldset><legend>Page settings</legend>
 <label>Headline<input value={String(settings.title)} maxLength={100} onChange={e=>update('title',e.target.value)}/></label>
 <label>Description<textarea value={String(settings.description)} maxLength={300} onChange={e=>update('description',e.target.value)}/></label>
 <label className="color-label">Accent colour<input type="color" value={String(settings.accent)} onChange={e=>update('accent',e.target.value)}/></label>
 <label>Corner radius <output>{String(settings.radius)}px</output><input type="range" min="0" max="28" value={Number(settings.radius)} onChange={e=>update('radius',Number(e.target.value))}/></label>
 </fieldset>;}
