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

test('stream preview replays the current draft without changing it', async ({ page }) => {
  await page.goto(route);
  const message = page.getByLabel('Your message');
  await message.fill('That was a clean clutch.');
  await page.getByRole('button', { name: '₹100', exact: true }).click();
  await page.getByRole('button', { name: 'Preview on stream' }).click();
  const dialog = page.getByRole('dialog', { name: 'On-stream preview' });
  await expect(dialog.getByText('That was a clean clutch.', { exact: true })).toBeVisible();
  await expect(dialog.getByText('₹100', { exact: true })).toBeVisible();
  await dialog.getByRole('button', { name: 'Play alert', exact: true }).click();
  await expect(dialog.getByRole('button', { name: 'Replay alert' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(message).toHaveValue('That was a clean clutch.');

  await page.getByRole('button', { name: 'HyperSound', exact: true }).click();
  await page.getByLabel('Choose a sound').selectOption('gg');
  await page.getByRole('button', { name: 'Preview on stream' }).click();
  await expect(dialog.getByText('GG, well played', { exact: true })).toBeVisible();
  await dialog.getByRole('button', { name: 'Play alert', exact: true }).click();
  await expect.poll(() => dialog.locator('audio').evaluate(audio => audio.currentTime)).toBeGreaterThan(0);
});
