import type { ComponentType } from 'react';
export type DemoSettings = Record<string,string|number|boolean>;
export type DemoProps = { settings:DemoSettings };
export type ControlsProps = DemoProps & { update:(key:string,value:string|number|boolean)=>void };
export type DemoDefinition = {
  title:string;
  version:number;
  defaults:DemoSettings;
  validate:(value:unknown)=>DemoSettings;
  Page:ComponentType<DemoProps>;
  Controls:ComponentType<ControlsProps>;
};
