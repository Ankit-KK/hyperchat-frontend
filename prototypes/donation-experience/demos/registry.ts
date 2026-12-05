import type { DemoDefinition } from './types';
import StarterPage from './starter/Page';
import StarterControls from './starter/Controls';
import { defaults, validate } from './starter/config';
/** Add each new folder here. Slugs must be lowercase words separated by hyphens. */
export const demos:Record<string,DemoDefinition> = {
  starter:{title:'Editable page starter',version:1,defaults,validate,Page:StarterPage,Controls:StarterControls},
};
