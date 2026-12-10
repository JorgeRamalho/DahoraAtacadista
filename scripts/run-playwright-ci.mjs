/**
 * E2E em modo CI local: next start + global-setup (migrate).
 */
import { spawnSync } from "node:child_process";

process.env.CI = "true";

const r = spawnSync(
  "npx",
  ["playwright", "test", "--project=desktop-chrome"],
  { stdio: "inherit", shell: true, env: process.env }
);

process.exit(r.status ?? 1);