import { test, expect } from "@playwright/test";
import { PAGES } from "./pages";
import { AUDIT_HREF, CALL_HREF } from "../lib/site";

/**
 * The funnel rule (website-plan.md §1): every page reaches the sale in one
 * click, and the free check's form still submits through to its confirmation.
 *
 * REPOINTED 2026-11-29 with the conversion redesign. The rule used to be
 * "one click to /free-check"; the sale is now the audit, with a call as the
 * alternative, so the test asks for a visible link to either. The hrefs come
 * from lib/site.ts, so this keeps passing, and keeps meaning the same thing,
 * on the day a checkout or booking link replaces the /contact fallbacks.
 */

const SALE_LINKS = `a[href="${AUDIT_HREF}"], a[href="${CALL_HREF}"]`;

for (const page of PAGES) {
  test(`${page.path} reaches the audit or a call in one click`, async ({ page: pw }) => {
    await pw.goto(page.path);
    // Filter to visible BEFORE .first(): the header's desktop pair is hidden
    // at phone width while the pill beside the menu button is showing. Any
    // visible link satisfies the rule; zero visible links is the regression.
    const links = pw.locator(SALE_LINKS).filter({ visible: true });
    await expect(
      links.first(),
      `${page.path} should have a visible link to the audit or a call`
    ).toBeVisible();
  });
}

test("the home fold asks for the audit and offers a call", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("main section").first();
  await expect(hero.locator(`a[href="${AUDIT_HREF}"]`)).toBeVisible();
  await expect(hero.locator(`a[href="${CALL_HREF}"]`)).toBeVisible();
  await expect(hero).toContainText("one-time");
});

test("the free-check form prefills its website field from ?site=", async ({ page }) => {
  // The home hero handed its domain over this way until 2026-11-29. The fold
  // no longer takes a domain, but the param is still how a link (an email, an
  // ad) hands one to the form, so the prefill keeps its test.
  await page.goto("/free-check/?site=bluequarrygrowth.example.com");
  // Normalised on arrival: people type a bare hostname, and the field it lands
  // in is type=url.
  await expect(page.locator("#website")).toHaveValue(
    "https://bluequarrygrowth.example.com"
  );
});

test("a ?site= value that is not a domain never reaches the field", async ({
  page,
}) => {
  await page.goto('/free-check/?site="><script>alert(1)</script>');
  await expect(page.locator("#website")).toHaveValue("");
  // The honeypot stays empty too: prefill must never trip our own bot trap.
  await expect(page.locator("#company_website")).toHaveValue("");
});

test("free-check form fills, submits, and confirms", async ({ page }) => {
  // Stub the Supabase insert so CI runs never write real rows to the leads
  // queue; the form's real submit path is still exercised.
  await page.route("**/rest/v1/leads", (route) =>
    route.fulfill({ status: 201, body: "" })
  );
  await page.goto("/free-check/");

  await page.fill("#business", "Bluequarry Growth (test)");
  await page.fill("#website", "https://bluequarry-test.example.com");
  await page.fill("#area", "Oakland, CA");
  await page.fill("#description", "B2B marketing for seed-stage startups.");
  await page.fill("#email", "founder@bluequarry-test.example.com");
  await page.getByRole("button", { name: "Run my free AI visibility check" }).click();

  const confirmation = page.getByTestId("free-check-confirmation");
  await expect(confirmation).toBeVisible();
  await expect(confirmation).toContainText("running your check");
  await expect(confirmation).toContainText("1–2 business days");
});
