import { expect, test } from '@playwright/test';

const route = '/donation-page-priview/demos/creator-edition';

test('mobile viewer fits both interaction modes on one screen', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'This check exercises phone viewport sizes.');

  for (const viewport of [
    { width: 320, height: 568 },
    { width: 360, height: 640 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto(route);
    await page.getByRole('heading', { name: 'Blue FlyZ' }).waitFor();
    await page.evaluate(() => document.fonts.ready);

    for (const mode of ['Message', 'HyperSound']) {
      await page.getByRole('button', { name: mode, exact: true }).click();
      const review = page.getByRole('button', { name: /Review interaction/ });
      await expect(review).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => ({
        verticalOverflow: document.documentElement.scrollHeight - innerHeight,
        horizontalOverflow: document.documentElement.scrollWidth - innerWidth,
      }))).toEqual({ verticalOverflow: 0, horizontalOverflow: 0 });
    }
  }

  await page.getByRole('button', { name: 'Message', exact: true }).click();
  await page.getByLabel('Your message').fill('Great stream!');
  await page.getByRole('button', { name: '₹100', exact: true }).click();
  await page.getByRole('button', { name: /Review interaction/ }).click();
  const checkout = page.getByRole('dialog');
  await expect(checkout.getByText('Great stream!', { exact: true })).toBeVisible();
  await checkout.getByRole('button', { name: 'Simulate checkout' }).click();
  await expect(checkout.getByRole('heading', { name: 'Demo complete' })).toBeVisible();
  await checkout.getByRole('button', { name: 'Back to the page' }).click();
  await expect(page.getByLabel('Your message')).toHaveValue('Great stream!');
});
