/**
 * Regenerates public/images/hero-shader.webp — the still phones get instead of
 * running the WebGL canvas — and guards the hero's text contrast.
 *
 * The FRAG in src/components/shader-hero.tsx runs on the GPU, so there is no way
 * to render it in CI. This is a CPU transliteration of it. That means the two can
 * drift, so SENTINELS below pins the constants that matter: change FRAG without
 * changing this file and the script fails instead of quietly writing a still that
 * no longer matches what desktop shows.
 *
 *   npm run hero:still
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const SHADER_SRC = new URL("../src/components/shader-hero.tsx", import.meta.url);
const OUT = new URL("../public/images/hero-shader.webp", import.meta.url);

/** Every tunable below, exactly as it appears in FRAG. Keep in lockstep. */
const SENTINELS = [
  "vec3(0.888,0.905,0.945)",
  "b += 1.15*exp(-3.4*length(uv-vec2(asp*0.872",
  "b += 0.85*exp(-3.8*length(uv-vec2(asp*0.394",
  "float v = 0.85*exp(-3.8*length(uv-vec2(asp*0.647",
  "b += mg*(0.26 + 2.6*u_energy);",
  "b *= mix(0.30, 1.0, smoothstep(0.10, 0.72, uv.y));",
  "clamp(b,0.0,1.0)*0.50",
  "clamp(v,0.0,1.0)*0.18",
  "dot(uv, dir)*8.0",
  "nrm * slope * 0.050",
  "abs(x + 0.35)) * 0.075",
];

const src = readFileSync(SHADER_SRC, "utf8");
const drifted = SENTINELS.filter((s) => !src.includes(s));
if (drifted.length) {
  console.error("FRAG has changed but this script has not. Missing:\n  " + drifted.join("\n  "));
  process.exit(1);
}

const fract = (x) => x - Math.floor(x);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const hash = (x, y) => fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453123);
function noise(px, py) {
  const ix = Math.floor(px), iy = Math.floor(py);
  const ux = ((px - ix) ** 2) * (3 - 2 * (px - ix));
  const uy = ((py - iy) ** 2) * (3 - 2 * (py - iy));
  return mix(
    mix(hash(ix, iy), hash(ix + 1, iy), ux),
    mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), ux),
    uy
  );
}
function fbm(px, py) {
  let v = 0, a = 0.5;
  for (let i = 0; i < 4; i++) { v += a * noise(px, py); px *= 2.03; py *= 2.03; a *= 0.5; }
  return v;
}
const len = Math.hypot;

function baseCol(ux, uy, t, asp, mouse) {
  const ang = fbm(ux * 1.5 + t * 0.04, uy * 1.5 + t * 0.04) * 6.28318;
  const m = fbm((ux + 0.35 * Math.cos(ang)) * 1.4 - t * 0.025, (uy + 0.35 * Math.sin(ang)) * 1.4 - t * 0.025);
  let col = mix3([1, 1, 1], [0.888, 0.905, 0.945], smoothstep(0.3, 0.78, m));
  col = mix3(col, [0.962, 0.965, 0.976], fbm(ux * 3 + t * 0.02, uy * 3 + t * 0.02) * 0.5);
  let b = 0;
  b += 1.15 * Math.exp(-3.4 * len(ux - (asp * 0.872 + 0.12 * Math.sin(t * 0.11)), uy - (0.98 + 0.08 * Math.cos(t * 0.09))));
  b += 0.85 * Math.exp(-3.8 * len(ux - (asp * 0.394 + 0.10 * Math.cos(t * 0.08)), uy - (1.22 + 0.08 * Math.sin(t * 0.10))));
  const v = 0.85 * Math.exp(-3.8 * len(ux - (asp * 0.647 + 0.15 * Math.sin(t * 0.06)), uy - 1.20));
  b += Math.exp(-3.0 * len(ux - mouse[0], uy - mouse[1])) * 0.26; // u_energy is 0 at rest
  b *= mix(0.30, 1.0, smoothstep(0.10, 0.72, uy)); // keep the bottom (headline + lede) clean
  col = mix3(col, [0.239, 0.361, 1.0], clamp(b, 0, 1) * 0.50);
  return mix3(col, [0.608, 0.302, 1.0], clamp(v, 0, 1) * 0.18);
}

const A31 = (31 * Math.PI) / 180;
const DIR = [Math.cos(A31), Math.sin(A31)];
const NRM = [-DIR[1], DIR[0]];

function render(W, H, t) {
  const asp = W / H;
  const mouse = [0.62 * asp, 1.0 - 0.45]; // pointer at its idle rest position
  const buf = Buffer.alloc(W * H * 3);
  for (let py = 0; py < H; py++) {
    for (let px = 0; px < W; px++) {
      const fx = px + 0.5, fy = H - py - 0.5; // gl_FragCoord is bottom-left origin
      const ux = (fx / W) * asp, uy = fy / H;
      const x = fract((ux * DIR[0] + uy * DIR[1]) * 8.0 + t * 0.15) * 2 - 1;
      const slope = -x / Math.max(Math.sqrt(Math.max(1 - x * x, 0)), 0.18);
      const ox = NRM[0] * slope * 0.050, oy = NRM[1] * slope * 0.050;
      const col = [
        baseCol(ux + ox * 1.35, uy + oy * 1.35, t, asp, mouse)[0],
        baseCol(ux + ox, uy + oy, t, asp, mouse)[1],
        baseCol(ux + ox * 0.65, uy + oy * 0.65, t, asp, mouse)[2],
      ];
      const add = smoothstep(0.22, 0.0, Math.abs(x + 0.35)) * 0.075;
      const mul = 1 - 0.06 * smoothstep(0.7, 1.0, Math.abs(x));
      const grain = (hash(fx + fract(t) * 61.7, fy + fract(t * 0.7) * 83.1) - 0.5) * 0.05;
      const o = (py * W + px) * 3;
      for (let k = 0; k < 3; k++) buf[o + k] = clamp(Math.round(((col[k] + add) * mul + grain) * 255), 0, 255);
    }
  }
  return { buf, W, H };
}

/* The headline and lede sit bottom-left over this backdrop. The lede is the
   lightest text on it, so it sets the floor: below 4.5:1 it fails WCAG AA at
   15px. Keep this in sync with the lede's class in sections/hero.tsx. */
const srgb = (c) => (c / 255 <= 0.03928 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4);
const lum = (r, g, b) => 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const LEDE = lum(55, 65, 81); // text-gray-700 #374151

function worstContrast({ buf, W, H }) {
  let worst = Infinity;
  for (let y = Math.floor(H * 0.55); y < Math.floor(H * 0.96); y++) {
    for (let x = Math.floor(W * 0.04); x < Math.floor(W * 0.62); x++) {
      const o = (y * W + x) * 3;
      worst = Math.min(worst, ratio(LEDE, lum(buf[o], buf[o + 1], buf[o + 2])));
    }
  }
  return worst;
}

let failed = false;
for (const [label, w, h] of [["desktop", 560, 315], ["tablet", 420, 400], ["phone", 240, 430]]) {
  for (const t of [3.0, 21.4, 60.0, 140.0]) {
    const c = worstContrast(render(w, h, t));
    const ok = c >= 4.5;
    if (!ok) failed = true;
    console.log(`${ok ? "ok  " : "FAIL"} ${label} t=${String(t).padEnd(6)} lede ${c.toFixed(2)}:1`);
  }
}

// t=21.4 is the frame the reduced-motion / still path renders, so the phone
// image matches what a desktop on reduced-motion sees.
const still = render(900, 1600, 21.4);
await sharp(still.buf, { raw: { width: 900, height: 1600, channels: 3 } })
  // Soft gradient + shader grain: 82 costs ~93KB, 72 is ~45KB and identical
  // at the size a phone paints it. This is on the mobile critical path.
  .webp({ quality: 72 })
  .toFile(fileURLToPath(OUT));
console.log("wrote public/images/hero-shader.webp 900x1600");

if (failed) {
  console.error("\nThe hero lede drops below 4.5:1 somewhere. Lighten the bottom-left.");
  process.exit(1);
}
