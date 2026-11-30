import { test, expect } from "@playwright/test";

test.use({ launchOptions: { executablePath: "/usr/bin/chromium", args: ["--no-sandbox", "--enable-unsafe-swiftshader"] } });

test("footer characters support replay, keyboard controls and reduced motion", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/support");
  const scene = page.locator(".footer-critters-scene");
  await page.locator(".footer-critters").scrollIntoViewIfNeeded();
  await expect(scene).toHaveAttribute("data-ready", "true");
  await expect(scene.locator("canvas")).toHaveCount(1);
  await scene.getByRole("button", { name: "Drop again" }).click();
  await scene.getByRole("button", { name: "Make them hop" }).focus();
  await page.keyboard.press("Enter");
  await scene.getByRole("button", { name: "Sound off" }).click();
  await expect(scene.getByRole("button", { name: "Sound on" })).toHaveAttribute("aria-pressed", "true");
  await scene.getByRole("button", { name: "Pause motion" }).click();
  await expect(scene.getByRole("button", { name: "Drop again" })).toBeDisabled();
  await expect(scene.locator("canvas")).toHaveCount(1);
  await scene.getByRole("button", { name: "Resume motion" }).click();
  await expect(scene.getByRole("button", { name: "Drop again" })).toBeEnabled();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(scene.getByRole("button", { name: "Make them hop" })).toBeDisabled();
  await expect(scene).toContainText("Motion is reduced.");
  await expect(scene.locator("canvas")).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("unavailable WebGL leaves existing footer usable", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (...args: Parameters<typeof original>) {
      if (String(args[0]).includes("webgl")) return null;
      return original.apply(this, args);
    } as typeof original;
  });
  await page.goto("/support");
  await page.locator(".footer-critters").scrollIntoViewIfNeeded();
  await expect(page.locator(".footer-critters")).toContainText("couldn’t load on this browser");
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "ankit@hyperchat.space", exact: true })).toBeVisible();
});

test("mobile footer stops drawing at rest and wakes for interaction", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "Mobile-specific rendering policy");
  await page.addInitScript(() => {
    let draws = 0;
    Object.defineProperty(window, "footerDraws", { get: () => draws });
    const original = WebGL2RenderingContext.prototype.drawElementsInstanced;
    WebGL2RenderingContext.prototype.drawElementsInstanced = function (...args) {
      if ((this.canvas as HTMLCanvasElement).closest(".footer-critters-stage")) draws++;
      return original.apply(this, args);
    };
  });
  const count = () => page.evaluate(() => (window as unknown as { footerDraws: number }).footerDraws);
  await page.goto("/support");
  await page.locator(".footer-critters").scrollIntoViewIfNeeded();
  await expect.poll(count).toBeGreaterThan(0);
  await page.waitForTimeout(700);
  const resting = await count();
  await page.waitForTimeout(700);
  expect(await count()).toBe(resting);
  await page.locator(".footer-critters").screenshot({ path: "test-results/footer-mobile-resting.png" });
  const buttons = page.getByRole("group", { name: "Footer character controls" }).getByRole("button");
  const boxes = await buttons.evaluateAll(nodes => nodes.map(node => { const r = node.getBoundingClientRect(); return { x: r.x, y: r.y, h: r.height }; }));
  expect(boxes[0].y).toBe(boxes[1].y);
  expect(boxes[2].y).toBe(boxes[3].y);
  expect(boxes[2].y).toBeGreaterThan(boxes[0].y);
  expect(boxes.every(box => box.h >= 44)).toBe(true);
  await page.getByRole("button", { name: "Make them hop" }).click();
  await expect.poll(count).toBeGreaterThan(resting + 6);
  await page.getByRole("button", { name: "Pause motion" }).click();
  await expect(page.getByRole("button", { name: "Resume motion" })).toBeEnabled();
  await page.waitForTimeout(500);
  const paused = await count();
  await page.waitForTimeout(600);
  expect(await count()).toBe(paused);
});
