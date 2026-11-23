// Static export build for shared hosting (Hostinger). Sets the flag in-process
// so the command is identical on PowerShell, cmd and bash — no cross-env dep.
import { spawnSync } from "node:child_process";

const r = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, NEXT_STATIC_EXPORT: "1" },
});
if (r.status !== 0) process.exit(r.status ?? 1);

// Next's exporter nests RSC prefetch payloads in a way a plain static host
// cannot resolve; alias them to the names the client actually requests.
const f = spawnSync("node", ["scripts/flatten-rsc-payloads.mjs"], {
  stdio: "inherit",
  shell: true,
});
process.exit(f.status ?? 1);
