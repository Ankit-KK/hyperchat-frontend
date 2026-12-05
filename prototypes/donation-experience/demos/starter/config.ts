import type { DemoSettings } from '../types';
export const defaults:DemoSettings = {title:'Make room for your next idea.',description:'This is your editable demo. Replace the layout, try a new interaction, and make it yours.',accent:'#C5F467',radius:16};
export function validate(value:unknown):DemoSettings {
 const v=value&&typeof value==='object'?value as Record<string,unknown>:{};
 return {title:typeof v.title==='string'?v.title.slice(0,100):defaults.title,description:typeof v.description==='string'?v.description.slice(0,300):defaults.description,accent:typeof v.accent==='string'&&/^#[0-9a-f]{6}$/i.test(v.accent)?v.accent:defaults.accent,radius:typeof v.radius==='number'&&Number.isFinite(v.radius)?Math.max(0,Math.min(28,v.radius)):defaults.radius};
}
