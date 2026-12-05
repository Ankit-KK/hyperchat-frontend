import { test, expect } from '@playwright/test';
const root='/donation-page-priview';

test('workshop opens the single design under review', async ({ page }) => {
  await page.goto(`${root}/demos`);
  await expect(page.getByRole('heading', { name: 'Creator Edition' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Customize', exact: true }))
    .toHaveAttribute('href', `${root}/demos/creator-edition/preview/`);
  await expect(page.locator('main a')).toHaveCount(2);
  await page.getByRole('link', { name: 'Open design' }).click();
  await expect(page.getByRole('heading', { name: 'Send an interaction' })).toBeVisible();
});
test('registered demo and customizer load directly, retain settings and reset',async({page},info)=>{
 await page.goto(`${root}/demos/starter/preview`);
 const viewer=page.frameLocator('iframe');await expect(viewer.getByRole('heading',{name:'Make room for your next idea.'})).toBeVisible();
 await page.getByLabel('Headline',{exact:true}).fill('My saved experiment');await expect(viewer.getByRole('heading',{name:'My saved experiment'})).toBeVisible();
 await page.reload();await expect(page.getByLabel('Headline',{exact:true})).toHaveValue('My saved experiment');await expect(viewer.getByRole('heading',{name:'My saved experiment'})).toBeVisible();
 await page.screenshot({path:`test-results/demo-workshop-${info.project.name}.png`,fullPage:false});
 await page.goto(`${root}/demos/starter`);await expect(page.getByRole('heading',{name:'My saved experiment'})).toBeVisible();await page.getByRole('button',{name:'Try an interaction'}).click();await expect(page.getByRole('status')).toContainText('It works.');
 await page.getByRole('link',{name:'Customize this page'}).click();await page.getByRole('button',{name:'Reset this demo'}).click();await expect(viewer.getByRole('heading',{name:'Make room for your next idea.'})).toBeVisible();
});
test('donation customization persists but viewer message does not',async({page})=>{
 await page.goto(`${root}/preview`);await page.getByLabel('Display name').fill('Saved creator');await page.reload();await expect(page.getByLabel('Display name')).toHaveValue('Saved creator');
 await page.goto(root);await expect(page.getByRole('heading',{name:/Saved.*creator/})).toBeVisible();await page.getByLabel('Your message',{exact:true}).fill('Do not persist this message');await page.reload();await expect(page.getByLabel('Your message',{exact:true})).toHaveValue('');
});
test('blocked storage retains working controls and gives a clear notice',async({page})=>{
 await page.addInitScript(()=>{Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError');};});
 await page.goto(`${root}/demos/starter/preview`);await expect(page.getByRole('status').filter({hasText:'Browser storage'})).toContainText('storage is unavailable or full');await page.getByLabel('Headline',{exact:true}).fill('Temporary change');await expect(page.frameLocator('iframe').getByRole('heading',{name:'Temporary change'})).toBeVisible();
});
