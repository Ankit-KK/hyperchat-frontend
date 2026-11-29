import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import PartnerEcosystem from "../src/components/partners/PartnerEcosystem";

test("partner preview presents honest rules, usable FAQ and accessible mobile layout", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/partner-program");
  await expect(page).toHaveTitle("HyperChat Partner Program | Grow Your Creator Network");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(".partner-launch-note")).toContainText("applications opening later");
  await expect(page.locator(".partner-process-step")).toHaveCount(4);
  await expect(page.locator(".partner-ecosystem")).toHaveCount(0);
  await expect(page.locator(".partner-commission")).toContainText("never exceeds 11%");
  await expect(page.getByRole("button", { name: "Pause network animation" })).toBeDisabled();
  await expect(page.locator(".partner-beam path[d]").first()).not.toHaveAttribute("d", "");
  await page.screenshot({ path: `test-results/partner-hero-${info.project.name}.png` });
  await page.locator(".partner-how").screenshot({ path: `test-results/partner-process-${info.project.name}.png` });
  await page.locator("summary").filter({ hasText: "Can I invite creators who already use HyperChat?" }).click();
  await expect(page.locator("details[open]")).toContainText("new creators only");
  await page.locator("summary").filter({ hasText: "How do agencies receive payments?" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details[open]").last()).toContainText("not automatic");
  const audit = await new AxeBuilder({ page }).include(".partner-page").analyze();
  expect(audit.violations.filter(v => ["serious", "critical"].includes(v.impact ?? ""))).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
  await page.evaluate(() => { (document.activeElement as HTMLElement)?.blur(); window.scrollTo(0, 0); });
  await page.locator(".partner-page").screenshot({ path: `test-results/partner-full-${info.project.name}.png` });
});

test("application validates locally and never sends, saves or claims an application", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const writes: string[] = [];
  page.on("request", r => { if (!["GET", "HEAD"].includes(r.method())) writes.push(r.url()); });
  await page.goto("/partner-program");
  await page.getByRole("link", { name: "Become a partner", exact: true }).click();
  await expect(page).toHaveURL(/#partner-application$/);
  await expect(page.getByRole("button", { name: "Submit application", exact: true })).toBeDisabled();
  await expect(page.locator(".partner-terms input")).toBeDisabled();
  await page.getByRole("button", { name: "Check details locally" }).click();
  await expect(page.locator("#partner-organization")).toBeFocused();
  await expect(page.locator("#partner-organization-error")).toBeVisible();
  const fields = { organization: "Test organization", name: "Test Representative", email: "test@example.org", country: "India", social: "javascript:alert(1)", creators: "10", description: "A local form validation test." };
  for (const [name, value] of Object.entries(fields)) await page.locator(`.partner-form [name="${name}"]`).fill(value);
  await page.locator('[name="type"]').selectOption("Creator agency");
  await page.getByRole("button", { name: "Check details locally" }).click();
  await expect(page.locator("#partner-social-error")).toContainText("http:// or https://");
  await page.locator('[name="social"]').fill("https://example.org/agency");
  await expect(page.locator("#partner-social-error")).toHaveCount(0);
  await page.getByRole("button", { name: "Check details locally" }).click();
  await expect(page.locator(".partner-form-status")).toContainText("nothing has been submitted or saved");
  expect(writes).toEqual([]);
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }))).not.toContain("Test organization");
  await page.locator(".partner-application").screenshot({ path: `test-results/partner-form-${info.project.name}.png`, style: ".header, .skip-link { visibility: hidden !important; }" });
});

test("network animation pauses and restores safely", async ({ page }) => {
  await page.goto("/partner-program");
  const network = page.locator(".partner-network");
  await network.scrollIntoViewIfNeeded();
  await expect(network.locator("path[stroke-dasharray]")).toHaveCount(1);
  await page.getByRole("button", { name: "Pause network animation" }).click();
  await expect(network.locator("path[stroke-dasharray]")).toHaveCount(0);
  await page.getByRole("button", { name: "Play network animation" }).click();
  await expect(network.locator("path[stroke-dasharray]")).toHaveCount(1);
  await page.locator(".partner-application").scrollIntoViewIfNeeded();
  await expect(network.locator("path[stroke-dasharray]")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await network.scrollIntoViewIfNeeded();
  await expect(network.locator("path[stroke-dasharray]")).toHaveCount(0);
});

test("partner count renders only verified valid data", () => {
  expect(renderToStaticMarkup(createElement(PartnerEcosystem))).toBe("");
  expect(renderToStaticMarkup(createElement(PartnerEcosystem, { data: { activeApprovedAgencies: -1, verifiedAt: "bad" } }))).toBe("");
  expect(renderToStaticMarkup(createElement(PartnerEcosystem, { data: { activeApprovedAgencies: 0, verifiedAt: "2026-11-29" } }))).toContain("approved, active partner agencies");
});


test("section navigation reaches the matching heading without header occlusion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/partner-program");
  const sections = page.getByRole("navigation", { name: "Partner page sections" });
  for (const [label, id] of [["How it works", "partner-how"], ["Commission", "partner-commission"], ["FAQs", "partner-faq"], ["Application", "partner-application"]]) {
    await sections.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
    const heading = await page.locator("#" + id + " h2").boundingBox();
    const header = await page.locator(".header").boundingBox();
    expect(heading!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
  }
});

test("network tells the agency-to-creators story in order", async ({ page }, info) => {
  await page.goto("/partner-program");
  const network = page.locator(".partner-network");
  await network.scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Pause network animation" }).click();
  await page.clock.install();
  await page.getByRole("button", { name: "Play network animation" }).click();
  await expect(network).toHaveAttribute("data-phase", "agency");
  await expect(network.locator("[data-highlighted=true]")).toHaveCount(1);
  await page.clock.runFor(650);
  await expect(network).toHaveAttribute("data-phase", "to-hub");
  await expect(network.locator("path[stroke-dasharray]")).toHaveCount(1);
  await page.clock.runFor(1050);
  await expect(network).toHaveAttribute("data-phase", "hub");
  await expect(network.locator(".partner-network-hub")).toHaveAttribute("data-highlighted", "true");
  await expect(network.locator(".partner-network-creator[data-highlighted=true]")).toHaveCount(0);
  await page.clock.runFor(550 + 1050);
  await expect(network).toHaveAttribute("data-phase", "creator-1");
  await expect(network.locator(".partner-network-creator[data-highlighted=true]")).toHaveCount(1);
  await page.clock.runFor(300 + 1050);
  await expect(network.locator(".partner-network-creator[data-highlighted=true]")).toHaveCount(2);
  await page.clock.runFor(300 + 1050);
  await expect(network).toHaveAttribute("data-phase", "connected");
  await expect(network.locator(".partner-network-creator[data-highlighted=true]")).toHaveCount(3);
  await network.screenshot({ path: `test-results/partner-network-connected-${info.project.name}.png`, animations: "disabled" });
  await page.clock.runFor(1800);
  await expect(network).toHaveAttribute("data-phase", "agency");
  await page.getByRole("button", { name: "Pause network animation" }).click();
  await page.clock.runFor(10000);
  await expect(network).toHaveAttribute("data-phase", "idle");
  await expect(network.locator("[data-highlighted=true]")).toHaveCount(0);
});
