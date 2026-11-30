import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PAGES } from "./pages";
import { CONTACT_AREA } from "../lib/contact";
import { AUDIT_HREF, CALL_HREF, EMAIL } from "../lib/site";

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

/* ---- /contact (rebuilt 2026-11-30) ---------------------------------------
   Both conversion buttons land on its form while their real destinations do
   not exist, so the form is now the sale's last step. These pin the three
   things that would lose a request without anyone noticing: the choice the
   button asked for, the row the queue will accept, and a failure that says
   so. Every submit is stubbed, so CI never writes to the live queue. */

/**
 * The anon INSERT grant, read from the SQL that sets it. A column outside it
 * fails the whole insert with 42501 and the visitor sees "That didn't send",
 * so the form may post only these. Reading the file rather than retyping the
 * list means the two cannot drift.
 */
const ANON_INSERT_COLUMNS = (() => {
  const sql = readFileSync(join(__dirname, "..", "scripts", "harden-leads-rls.sql"), "utf8");
  const grant = sql.match(/grant insert \(([^)]+)\)\s+on public\.leads to anon/i);
  if (!grant) throw new Error("no anon INSERT grant found in scripts/harden-leads-rls.sql");
  return grant[1].split(",").map((c) => c.trim());
})();

const choice = (page: Page, id: string) => page.locator(`input[name="intent"][value="${id}"]`);

test("the contact form opens on the choice the button asked for", async ({ page }) => {
  await page.goto("/contact/#audit");
  await expect(choice(page, "audit")).toBeChecked();
  await expect(page.getByRole("button", { name: "Request the audit" })).toBeEnabled();

  await page.goto("/contact/#call");
  await expect(choice(page, "call")).toBeChecked();

  // The footer's plain Contact link names no choice: a call, the smallest step.
  await page.goto("/contact/");
  await expect(choice(page, "call")).toBeChecked();
});

test("the header's pair re-chooses while already on /contact", async ({ page }) => {
  // Next moves the hash with pushState on a same-page link, which fires no
  // hashchange, so the form has to read the click itself.
  await page.goto("/contact/#call");
  await expect(choice(page, "call")).toBeChecked();
  await page.locator(`header a[href="${AUDIT_HREF}"]`).filter({ visible: true }).first().click();
  await expect(choice(page, "audit")).toBeChecked();
});

test("the contact form sends one row the queue accepts, then confirms", async ({ page }) => {
  const posts: Record<string, unknown>[] = [];
  await page.route("**/rest/v1/leads", async (route) => {
    posts.push(route.request().postDataJSON());
    await route.fulfill({ status: 201, body: "" });
  });
  await page.goto("/contact/?src=test-campaign#audit");

  await page.fill("#business", "Bluequarry Growth (test)");
  // A bare hostname, the way people type it: the row needs the scheme.
  await page.fill("#website", "bluequarry-test.example.com");
  await page.fill("#email", "founder@bluequarry-test.example.com");
  await page.fill("#note", "Mostly Oakland. Competing with two agencies.");
  await page.getByRole("button", { name: "Request the audit" }).click();

  const confirmation = page.getByTestId("contact-confirmation");
  await expect(confirmation).toBeVisible();
  await expect(confirmation).toContainText("Your invoice is next");
  await expect(confirmation).toContainText("founder@bluequarry-test.example.com");

  expect(posts).toHaveLength(1);
  const row = posts[0];
  for (const column of Object.keys(row)) {
    expect(ANON_INSERT_COLUMNS, `"${column}" is outside the anon INSERT grant`).toContain(column);
  }
  expect(row).toMatchObject({
    business: "Bluequarry Growth (test)",
    website: "https://bluequarry-test.example.com",
    area: CONTACT_AREA,
    email: "founder@bluequarry-test.example.com",
    // The marker scripts/contact-inquiries.sql routes on, with the campaign kept.
    source: "contact:audit:test-campaign",
  });
  expect(row.description).toBe(
    "Contact form: wants to start the audit.\n\nMostly Oakland. Competing with two agencies."
  );

  // A typo in the address is the quiet way a request is lost. The visitor
  // sees the address and can go back with everything still filled in.
  await page.getByRole("button", { name: /Edit and resend/ }).click();
  await expect(page.locator("#email")).toHaveValue("founder@bluequarry-test.example.com");
  await expect(choice(page, "audit")).toBeChecked();
});

test("a question cannot be sent without the question", async ({ page }) => {
  let posted = false;
  await page.route("**/rest/v1/leads", (route) => {
    posted = true;
    return route.fulfill({ status: 201, body: "" });
  });
  await page.goto("/contact/");
  await page.locator('label:has(input[value="question"])').click();
  await page.fill("#business", "Bluequarry Growth (test)");
  await page.fill("#website", "bluequarry-test.example.com");
  await page.fill("#email", "founder@bluequarry-test.example.com");
  await page.getByRole("button", { name: "Send my question" }).click();

  await expect(page.getByTestId("contact-confirmation")).toHaveCount(0);
  expect(await page.locator("#note").evaluate((el: HTMLTextAreaElement) => el.validity.valid)).toBe(false);
  expect(posted).toBe(false);
});

test("a failed send says so and gives the address", async ({ page }) => {
  // The 2026-07 failure mode: a dead key returns 401 and nothing else happens.
  // The form must say it did not send, never confirm.
  await page.route("**/rest/v1/leads", (route) => route.fulfill({ status: 401, body: "" }));
  await page.goto("/contact/#call");
  await page.fill("#business", "Bluequarry Growth (test)");
  await page.fill("#website", "https://bluequarry-test.example.com");
  await page.fill("#email", "founder@bluequarry-test.example.com");
  await page.getByRole("button", { name: "Request a call" }).click();

  // Scoped to the form: Next's route announcer is a role=alert too.
  const alert = page.getByTestId("contact-form").getByRole("alert");
  await expect(alert).toContainText("didn’t send");
  await expect(alert).toContainText(EMAIL);
  await expect(page.getByTestId("contact-confirmation")).toHaveCount(0);
  // Nothing typed is lost: they can retry or copy it into an email.
  await expect(page.locator("#email")).toHaveValue("founder@bluequarry-test.example.com");
});
