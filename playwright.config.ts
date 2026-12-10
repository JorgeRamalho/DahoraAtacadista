import fs from "node:fs";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

const testPort = process.env.PLAYWRIGHT_PORT ?? "3012";
const baseURL = `http://127.0.0.1:${testPort}`;
const isCI = Boolean(process.env.CI);

function loadDotEnv(): Record<string, string> {
  const envPath = path.join(__dirname, ".env");
  const vars: Record<string, string> = {};
  if (!fs.existsSync(envPath)) return vars;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    vars[key] = value;
  }
  return vars;
}

const fileEnv = loadDotEnv();

const webServerEnv: Record<string, string> = {
  ...fileEnv,
  ...Object.fromEntries(
    Object.entries(process.env).filter(([, v]) => v != null && v !== "") as [string, string][]
  ),
  SESSION_SECRET:
    process.env.SESSION_SECRET ??
    fileEnv.SESSION_SECRET ??
    "playwright-local-test-secret",
};

export default defineConfig({
  testDir: "./e2e",
  globalSetup: isCI ? "./e2e/global-setup.ts" : undefined,
  fullyParallel: !isCI,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: isCI
      ? `npm run start -- --port ${testPort}`
      : `node scripts/ensure-env.mjs && npx next dev --port ${testPort}`,
    url: baseURL,
    reuseExistingServer: !isCI,
    timeout: 180_000,
    env: webServerEnv,
  },
  projects: isCI
    ? [{ name: "desktop-chrome", use: { ...devices["Desktop Chrome"] } }]
    : [
        { name: "desktop-chrome", use: { ...devices["Desktop Chrome"] } },
        { name: "mobile-pixel", use: { ...devices["Pixel 7"] } },
      ],
});