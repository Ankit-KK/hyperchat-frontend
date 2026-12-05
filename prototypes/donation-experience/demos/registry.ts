import type { DemoDefinition } from './types';
import StarterPage from './starter/Page';
import StarterControls from './starter/Controls';
import { defaults, validate } from './starter/config';
import SkyGardenPage from './sky-garden/Page';
import SkyGardenControls from './sky-garden/Controls';
import { defaults as skyDefaults, validate as validateSky } from './sky-garden/config';
import NightArenaPage from './night-arena/Page';
import NightArenaControls from './night-arena/Controls';
import { defaults as arenaDefaults, validate as validateArena } from './night-arena/config';

import CreatorEdition from './creator-edition/Page';
import CreatorControls from './creator-edition/Controls';
import { defaults as creatorDefaults, validate as validateCreator } from './creator-edition/config';

/** Add each new folder here. Slugs must be lowercase words separated by hyphens. */
export const demos: Record<string, DemoDefinition> = {
  starter: { title: 'Editable page starter', version: 1, defaults, validate, Page: StarterPage, Controls: StarterControls },
  'sky-garden': { title: 'Sky Garden', version: 1, defaults: skyDefaults, validate: validateSky, Page: SkyGardenPage, Controls: SkyGardenControls },
  'night-arena': { title: 'Night Arena', version: 1, defaults: arenaDefaults, validate: validateArena, Page: NightArenaPage, Controls: NightArenaControls },
  'creator-edition': {
    title: 'Creator Edition',
    version: 1,
    defaults: creatorDefaults,
    validate: validateCreator,
    Page: CreatorEdition,
    Controls: CreatorControls,
  },
};
