import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const route='/donation-page-priview';
test('donation route loads independently, keeps local assets and completes mock checkout',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(route);await page.evaluate(()=>document.fonts.ready);
 await expect(page.getByRole('heading',{name:/Blue.*FlyZ/})).toBeVisible();
 await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex/);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect(await page.locator('img').evaluateAll(imgs=>imgs.every(i=>(i as HTMLImageElement).complete&&(i as HTMLImageElement).naturalWidth>0))).toBe(true);
 await expect(page.locator('.tear-footer')).toHaveCount(0);
 const audit=await new AxeBuilder({page}).analyze();expect(audit.violations.filter(v=>['serious','critical'].includes(v.impact||''))).toEqual([]);
 await page.screenshot({path:`test-results/donation-integrated-${info.project.name}.png`,fullPage:true});
 await page.getByLabel('Your message',{exact:true}).fill('A moment worth sharing.');await page.getByRole('button',{name:/Make their day/}).click();await page.getByRole('button',{name:'Continue with Razorpay'}).click();await page.getByRole('button',{name:'Simulate payment'}).click();await expect(page.getByRole('heading',{name:'That’s a good moment.'})).toBeVisible();await page.getByRole('button',{name:'Back to Blue FlyZ'}).click();
 await page.getByRole('button',{name:'HyperSound',exact:true}).click();await page.getByRole('button',{name:'Preview Clutch bell'}).click();await expect(page.getByRole('button',{name:'Stop Clutch bell'})).toBeVisible();await page.getByRole('button',{name:'Select Clutch bell'}).click();await expect(page.locator('.attachment')).toContainText('Clutch bell');expect(errors).toEqual([]);
});
test('integrated studio targets the nested viewer and main site remains separate',async({page})=>{
 await page.goto(`${route}/preview/`);const viewer=page.frameLocator('iframe');await expect(viewer.getByRole('heading',{name:/Blue.*FlyZ/})).toBeVisible();await page.getByRole('combobox',{name:'Palette',exact:true}).selectOption('amber');await page.getByLabel('Display name').fill('Ankit Live');await expect(viewer.getByRole('heading',{name:/Ankit.*Live/})).toBeVisible();await expect(viewer.locator('.experience')).toHaveAttribute('style',/--accent: #FFBF69/);await expect(page.getByRole('link',{name:'Open default viewer'})).toHaveAttribute('href',`${route}/`);
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/support');await expect(page.getByRole('contentinfo')).toBeVisible();await expect(page.locator('.experience')).toHaveCount(0);
});
