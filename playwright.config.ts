import { defineConfig, devices } from "@playwright/test";

/**
 * Runs against the static export in out/ (npm run build first), or against a
 * deploy preview via BASE_URL=https://... npm test
 */
const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:4317";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: BASE_URL,
    // Reduced motion is the stable state to screenshot and assert against:
    // the home fold does not pin and the steps do not stack (globals.css,
    // "Pin and stack"), the rate bars are full, and the console never
    // autoplays. motion.spec.ts opts back in where motion is the subject.
    contextOptions: { reducedMotion: "reduce" },
  },

  /**
   * Chromium alone was hiding a whole class of risk: the header is
   * position:fixed with a backdrop-filter on every page, and its dress is
   * chosen with :has(), all of which WebKit and iOS Safari handle differently.
   *
   * visual.spec.ts runs on chromium ONLY. It writes to fixed paths in
   * tests/screenshots/ for the design-critique loop, so running it in three
   * projects would just have them overwrite each other's output.
   */
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      // Runs visual.spec too, into tests/screenshots/webkit/, so there is a
      // Safari reference to diff against when touching fixed positioning.
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "mobile-safari",
      use: { ...devices["iPhone 15"] },
      testIgnore: /visual\.spec\.ts/,
    },
  ],

  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "python3 -m http.server 4317 -d out",
        url: BASE_URL,
        reuseExistingServer: true,
      },
});
