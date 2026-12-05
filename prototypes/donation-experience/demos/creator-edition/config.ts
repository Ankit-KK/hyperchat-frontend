import type { DemoSettings } from '../types';

export const defaults = {
  creator: 'Blue FlyZ',
  tagline: 'Good games. Better company.',
  minimum: 50,
} satisfies DemoSettings;

export function validate(value: unknown): DemoSettings {
  const input = value && typeof value === 'object' ? value as Record<string, unknown> : {};
  return {
    creator: typeof input.creator === 'string' ? input.creator.slice(0, 40) : defaults.creator,
    tagline: typeof input.tagline === 'string' ? input.tagline.slice(0, 100) : defaults.tagline,
    minimum: typeof input.minimum === 'number' && Number.isFinite(input.minimum)
      ? Math.min(2000, Math.max(10, Math.round(input.minimum))) : defaults.minimum,
  };
}
