/**
 * Post-export fix for Next 16 `output: "export"`.
 *
 * The exporter writes each route's RSC prefetch payload into a nested folder:
 *
 *   out/about/__next.about/__PAGE__.txt
 *   out/services/sap-btp/__next.services/$d$pillar/__PAGE__.txt
 *
 * but the client router asks for the same payload with '.' as the separator:
 *
 *   /about/__next.about.__PAGE__.txt
 *   /services/sap-btp/__next.services.$d$pillar.__PAGE__.txt
 *
 * On a Node host the server resolves both; a plain static host (Apache on
 * Hostinger) does not, so every link hover 404s and client-side navigation
 * falls back to a full page load. This copies each nested payload to the
 * dotted name alongside it. The originals are left in place — they cost a few
 * KB and removing them risks breaking whatever else may reference them.
 */
import { readdir, copyFile, stat } from "node:fs/promises";
import path from "node:path";

const OUT = "out";

/** Every file underneath `dir`, as paths relative to `dir`. */
async function walk(dir, base = dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full, base)));
    else out.push(path.relative(base, full));
  }
  return out;
}

/** Directories named `__next.<segment>` are the payload roots. */
async function findPayloadRoots(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) found.push(full);
    else found.push(...(await findPayloadRoots(full)));
  }
  return found;
}

try {
  await stat(OUT);
} catch {
  console.error("flatten-rsc-payloads: no out/ directory — run the export first.");
  process.exit(1);
}

let copied = 0;
for (const root of await findPayloadRoots(OUT)) {
  const parent = path.dirname(root);
  const rootName = path.basename(root);
  for (const rel of await walk(root)) {
    // "$d$pillar/__PAGE__.txt" -> "$d$pillar.__PAGE__.txt"
    const dotted = rel.split(path.sep).join(".");
    await copyFile(path.join(root, rel), path.join(parent, `${rootName}.${dotted}`));
    copied++;
  }
}
console.log(`flatten-rsc-payloads: wrote ${copied} dotted payload aliases`);
