import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('viewer layout, local assets, contrast and responsive screenshots',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');await page.evaluate(()=>document.fonts.ready);
 await expect(page.getByRole('heading',{name:'You’re part of the stream.'})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect(await page.locator('img').evaluateAll(imgs=>imgs.every(i=>(i as HTMLImageElement).complete&&(i as HTMLImageElement).naturalWidth>0))).toBe(true);
 const audit=await new AxeBuilder({page}).analyze();expect(audit.violations.filter(v=>['serious','critical'].includes(v.impact||''))).toEqual([]);
 await page.screenshot({path:`test-results/viewer-${info.project.name}.png`,fullPage:true});expect(errors).toEqual([]);
});

test('text checkout, focus restoration, currency, TTS and preserved state',async({page})=>{
 await page.goto('/');await page.getByLabel('Your name').fill('Ankit');await page.getByLabel('Your message',{exact:true}).fill('That last round was unreal.');
 const rewards=page.getByRole('button',{name:'View viewer rewards'});await rewards.click();await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);await expect(rewards).toBeFocused();
 await expect(page.getByLabel('Your message',{exact:true})).toHaveValue('That last round was unreal.');
 await page.getByRole('button',{name:'INR',exact:true}).click();await page.getByRole('button',{name:'$ US Dollar USD'}).click();await expect(page.getByLabel('Your amount')).toHaveValue('2');
 await page.getByRole('button',{name:'$1',exact:true}).click();await expect(page.getByRole('switch')).toBeDisabled();await page.getByRole('button',{name:'$2',exact:true}).click();await expect(page.getByRole('switch')).toBeEnabled();
 await page.getByRole('button',{name:/Make their day/}).click();await page.getByRole('button',{name:/Stripe Cards/}).click();await page.getByRole('button',{name:'Continue with Stripe'}).click();await expect(page.getByRole('dialog')).toContainText('Ankit');await page.getByRole('button',{name:'Simulate payment'}).click();await expect(page.getByRole('heading',{name:'That’s a good moment.'})).toBeVisible();await expect(page.getByRole('dialog')).toContainText('No money was charged');await page.getByRole('button',{name:'Back to Blue FlyZ'}).click();await expect(page.getByLabel('Your message',{exact:true})).toHaveValue('That last round was unreal.');
});

test('sound preview is separate from selection and search has an empty state',async({page},info)=>{
 await page.goto('/');await page.getByRole('button',{name:'HyperSound',exact:true}).click();await page.getByLabel('Search sounds').fill('nothing like this');await expect(page.getByText('No sounds found.')).toBeVisible();await page.getByLabel('Search sounds').fill('Clutch');await page.getByRole('button',{name:'Preview Clutch bell'}).click();await expect(page.getByRole('button',{name:'Stop Clutch bell'})).toBeVisible();await expect(page.getByRole('button',{name:'Select Clutch bell'})).toHaveAttribute('aria-pressed','false');await page.screenshot({path:`test-results/sound-${info.project.name}.png`,fullPage:false});await page.getByRole('button',{name:'Select Clutch bell'}).click();await expect(page.getByRole('dialog')).toHaveCount(0);await expect(page.locator('.attachment')).toContainText('Clutch bell');
});

test('media validation, GIF preview and removal preserve donor name',async({page})=>{
 await page.goto('/');await page.getByLabel('Your name').fill('Ankit');await page.getByRole('button',{name:'Media',exact:true}).click();await page.getByLabel('Upload image or GIF').setInputFiles({name:'not-an-image.txt',mimeType:'text/plain',buffer:Buffer.from('hello')});await expect(page.locator('.experience').getByRole('alert')).toContainText('Choose a JPG');await page.getByRole('button',{name:'Select animated Good game GIF'}).click();await expect(page.locator('.media-preview')).toBeVisible();await page.getByRole('button',{name:'Use this media'}).click();await expect(page.getByLabel('Your name')).toHaveValue('Ankit');await page.getByRole('button',{name:'Change media'}).click();await page.getByRole('button',{name:'Remove media'}).click();await expect(page.locator('.media-preview')).toHaveCount(0);
});

test('voice permission failure is clear and sample can be played or removed',async({page})=>{
 await page.addInitScript(()=>{navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('Denied','NotAllowedError');};});
 await page.goto('/');await page.getByRole('button',{name:'Voice',exact:true}).click();await page.getByRole('button',{name:'Start recording'}).click();await expect(page.locator('.experience').getByRole('alert')).toContainText('Microphone unavailable');await page.getByRole('button',{name:'Try a local audio sample'}).click();await expect(page.locator('audio')).toHaveAttribute('src','/assets/sample.wav');await page.getByRole('button',{name:'Use this recording'}).click();await expect(page.locator('.attachment')).toContainText('Your recording · 3s');await page.getByRole('button',{name:'Edit recording'}).click();await page.getByRole('button',{name:'Delete recording'}).click();await expect(page.locator('audio')).toHaveCount(0);
});

test('amount and dynamic message limits are enforced without losing input',async({page})=>{
 await page.goto('/');await page.getByLabel('Your message',{exact:true}).fill('a'.repeat(140));await page.getByLabel('Your amount').fill('50');await page.getByRole('button',{name:/Make their day/}).click();await expect(page.locator('.experience').getByRole('alert')).toContainText('100 characters');await page.getByLabel('Your amount').fill('-1');await page.getByRole('button',{name:/Make their day/}).click();await expect(page.locator('.experience').getByRole('alert')).toContainText('Choose an amount');await page.getByLabel('Your amount').fill('100');await page.getByRole('button',{name:/Make their day/}).click();await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('button',{name:'Continue with Razorpay'}).click();await page.getByRole('button',{name:'Simulate payment'}).click();await page.getByRole('button',{name:'Cancel simulation'}).click();await expect(page.getByRole('dialog')).toContainText('Simulation cancelled.');await page.getByRole('button',{name:'Return to your message'}).click();await expect(page.getByLabel('Your message',{exact:true})).toHaveValue('a'.repeat(140));
});

test('preview changes theme, identity, viewport, enabled types and failure state',async({page},info)=>{
 await page.goto('/preview');const viewer=page.frameLocator('iframe');await expect(viewer.getByRole('heading',{name:'Make it a moment.'})).toBeVisible();await page.getByRole('combobox',{name:'Palette',exact:true}).selectOption('coral');await page.getByLabel('Display name').fill('Ankit Live');await expect(viewer.locator('.creator-name')).toContainText('Ankit Live');await expect(viewer.locator('.experience')).toHaveAttribute('style',/--accent: #FF705D/);await page.getByLabel('Voice',{exact:true}).uncheck();await expect(viewer.getByRole('button',{name:'Voice',exact:true})).toHaveCount(0);await page.getByRole('combobox',{name:'Checkout outcome'}).selectOption('failed');await viewer.getByLabel('Your message',{exact:true}).fill('Testing safely');await viewer.getByRole('button',{name:/Make their day/}).click();await viewer.getByRole('button',{name:'Continue with Razorpay'}).click();await viewer.getByRole('button',{name:'Simulate payment'}).click();await expect(viewer.getByRole('heading',{name:'Demo payment declined.'})).toBeVisible();await viewer.getByRole('button',{name:'Return to your message'}).click();await page.getByRole('button',{name:'Mobile',exact:true}).click();await expect(page.locator('.device-frame')).toHaveClass(/mobile/);await page.screenshot({path:`test-results/studio-${info.project.name}.png`,fullPage:false});
});

test('dialog traps focus, closes predictably and supports reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await page.getByRole('button',{name:'View viewer rewards'}).click();for(let i=0;i<5;i++){await page.keyboard.press('Tab');expect(await page.evaluate(()=>!!document.activeElement?.closest('dialog'))).toBe(true);}await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);await page.getByRole('button',{name:'About this prototype'}).click();const audit=await new AxeBuilder({page}).include('dialog').analyze();expect(audit.violations.filter(v=>['serious','critical'].includes(v.impact||''))).toEqual([]);
});

test('records actual browser audio and releases the microphone when closed',async({page,context})=>{
 await context.grantPermissions(['microphone']);
 await page.addInitScript(()=>{
   const get=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
   navigator.mediaDevices.getUserMedia=async constraints=>{const stream=await get(constraints);(window as unknown as {testStream:MediaStream}).testStream=stream;return stream;};
 });
 await page.goto('/');await page.getByRole('button',{name:'Voice',exact:true}).click();await page.getByRole('button',{name:'Start recording'}).click();await expect(page.getByRole('button',{name:'Stop recording'})).toBeVisible();await page.waitForTimeout(1100);await page.getByRole('button',{name:'Stop recording'}).click();await expect(page.locator('audio')).toHaveAttribute('src',/^blob:/);expect(await page.evaluate(()=>(window as unknown as {testStream:MediaStream}).testStream.getTracks().every(t=>t.readyState==='ended'))).toBe(true);
 await page.locator('audio').evaluate(async(audio:HTMLAudioElement)=>{await audio.play();});await expect.poll(()=>page.locator('audio').evaluate((audio:HTMLAudioElement)=>audio.paused)).toBe(false);await page.getByRole('button',{name:'Record again'}).click();await expect(page.getByRole('button',{name:'Stop recording'})).toBeVisible();await page.getByRole('button',{name:'Close dialog'}).click();await expect(page.getByRole('dialog')).toHaveCount(0);expect(await page.evaluate(()=>(window as unknown as {testStream:MediaStream}).testStream.getTracks().every(t=>t.readyState==='ended'))).toBe(true);
});

test('a retained long text draft never blocks a different interaction',async({page})=>{
 await page.goto('/');await page.getByLabel('Your amount').fill('500');await page.getByLabel('Your message',{exact:true}).fill('a'.repeat(400));await page.getByRole('button',{name:'HyperSound',exact:true}).click();await page.getByRole('button',{name:'Select Clutch bell'}).click();await page.getByLabel('Your amount').fill('50');await page.getByRole('button',{name:/Make their day/}).click();await expect(page.getByRole('heading',{name:'Choose how to pay.'})).toBeVisible();
});

test('mobile sheet spans viewport and an older sound cannot overwrite playback state',async({page},info)=>{
 await page.addInitScript(()=>{let calls=0;HTMLMediaElement.prototype.play=function(){calls++;return calls===1?new Promise((_,reject)=>setTimeout(()=>reject(new Error('older request')),250)):Promise.resolve();};});
 await page.goto('/');await page.getByRole('button',{name:'HyperSound',exact:true}).click();await page.getByRole('button',{name:'Preview Clutch bell'}).click();await page.getByRole('button',{name:'Preview Level up'}).click();await page.waitForTimeout(350);await expect(page.getByRole('button',{name:'Stop Level up'})).toBeVisible();
 if(info.project.name==='mobile'){const rect=await page.getByRole('dialog').boundingBox();expect(rect!.x).toBe(0);expect(rect!.width).toBe(390);}
});

test('a pending image decode cannot overwrite a newer GIF selection',async({page})=>{
 await page.addInitScript(()=>{const pending:Array<()=>void>=[];(window as unknown as {releaseImages:()=>void}).releaseImages=()=>pending.forEach(fn=>fn());const Original=window.Image;const descriptor=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src')!;window.Image=function(){const image=new Original();Object.defineProperty(image,'src',{set(value:string){pending.push(()=>descriptor.set!.call(image,value));},get(){return descriptor.get!.call(image);}});return image;} as unknown as typeof Image;});
 await page.goto('/');await page.getByRole('button',{name:'Media',exact:true}).click();await page.getByLabel('Upload image or GIF').setInputFiles('public/assets/moment.webp');await page.getByRole('button',{name:'Select animated Good game GIF'}).click();await page.evaluate(()=>(window as unknown as {releaseImages:()=>void}).releaseImages());await page.waitForTimeout(100);await expect(page.locator('.media-preview')).toHaveAttribute('src','/assets/gg.gif');await expect(page.locator('.media-actions')).toContainText('Good game.gif');
});
