"use client";

import { useEffect, useRef } from "react";

/*
 * Self-contained WebGL hero background. Reproduces the spec'd stack in one
 * fragment pass: Swirl (white→#eef0f4) + ChromaFlow (#3D5CFF, pointer-reactive
 * momentum bloom) + FlutedGlass (angle 31°, refraction+aberration) + FilmGrain.
 * Structure comes from design-reference/shader-hero.js; the constants have
 * since been retuned (deeper folds, ribs at the spec'd frequency 8, blue
 * biased to the top-right) because the original read as flat white stripes.
 * The hero headline and lede sit bottom-left, so that corner is deliberately
 * left near-white — `npm run hero:still` re-checks the contrast there and
 * regenerates public/images/hero-shader.webp. Run it after touching FRAG.
 */

const VERT = `attribute vec2 a_pos;
void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`;

const FRAG = `precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_energy;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x), mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x), u.y);
}
float fbm(vec2 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }

vec3 baseCol(vec2 uv, float t, float asp){
  float ang = fbm(uv*1.5 + t*0.04)*6.28318;
  vec2 q = uv + 0.35*vec2(cos(ang), sin(ang));
  float m = fbm(q*1.4 - t*0.025);
  vec3 col = mix(vec3(1.0), vec3(0.888,0.905,0.945), smoothstep(0.3,0.78,m));
  col = mix(col, vec3(0.962,0.965,0.976), fbm(uv*3.0 + t*0.02)*0.5);
  vec3 blue = vec3(0.239,0.361,1.0);
  vec3 violet = vec3(0.608,0.302,1.0);
  float b = 0.0;
  b += 1.15*exp(-3.4*length(uv-vec2(asp*0.872+0.12*sin(t*0.11), 0.98+0.08*cos(t*0.09))));
  b += 0.85*exp(-3.8*length(uv-vec2(asp*0.394+0.10*cos(t*0.08), 1.22+0.08*sin(t*0.10))));
  float v = 0.85*exp(-3.8*length(uv-vec2(asp*0.647+0.15*sin(t*0.06), 1.20)));
  float mg = exp(-3.0*length(uv - u_mouse));
  b += mg*(0.26 + 2.6*u_energy);
  // The headline and lede sit bottom-left over this. Fade the blue out down
  // there so the copy stays readable at every aspect ratio, not just desktop.
  b *= mix(0.30, 1.0, smoothstep(0.10, 0.72, uv.y));
  col = mix(col, blue, clamp(b,0.0,1.0)*0.50);
  col = mix(col, violet, clamp(v,0.0,1.0)*0.18);
  return col;
}

void main(){
  vec2 uv = gl_FragCoord.xy/u_res;
  float asp = u_res.x/u_res.y;
  uv.x *= asp;
  float t = u_time;
  float a = radians(31.0);
  vec2 dir = vec2(cos(a), sin(a));
  vec2 nrm = vec2(-dir.y, dir.x);
  float s = dot(uv, dir)*8.0 + t*0.15;
  float x = fract(s)*2.0 - 1.0;
  float prof = sqrt(max(1.0 - x*x, 0.0));
  float slope = -x / max(prof, 0.18);
  vec2 off = nrm * slope * 0.050;
  vec3 col;
  col.r = baseCol(uv + off*1.35, t, asp).r;
  col.g = baseCol(uv + off, t, asp).g;
  col.b = baseCol(uv + off*0.65, t, asp).b;
  col += smoothstep(0.22, 0.0, abs(x + 0.35)) * 0.075;
  col *= 1.0 - 0.06*smoothstep(0.7, 1.0, abs(x));
  col += (hash(gl_FragCoord.xy + vec2(fract(t)*61.7, fract(t*0.7)*83.1)) - 0.5)*0.05;
  gl_FragColor = vec4(col, 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn("shader-hero compile:", gl.getShaderInfoLog(sh));
    return null;
  }
  return sh;
}

export function ShaderHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = canvas?.parentElement;
    if (!canvas || !wrap) return;

    const gl =
      (canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" }) as WebGLRenderingContext | null) ??
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const pr = gl.createProgram();
    if (!pr) return;
    gl.attachShader(pr, vs);
    gl.attachShader(pr, fs);
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      console.warn("shader-hero link:", gl.getProgramInfoLog(pr));
      return;
    }
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(pr, "u_res");
    const uTime = gl.getUniformLocation(pr, "u_time");
    const uMouse = gl.getUniformLocation(pr, "u_mouse");
    const uEnergy = gl.getUniformLocation(pr, "u_energy");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(wrap.clientWidth * dpr));
      const h = Math.max(1, Math.round(wrap.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    // pointer state (normalized 0..1, y top-down): actual, inertial, energy
    let px = 0.62,
      py = 0.45;
    let tx = 0.62,
      ty = 0.45;
    let energy = 0;
    let lastCX: number | null = null;
    let lastCY: number | null = null;

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      const cx = e.clientX,
        cy = e.clientY;
      if (cy < r.top - 80 || cy > r.bottom + 80 || cx < r.left - 80 || cx > r.right + 80) return;
      tx = (cx - r.left) / r.width;
      ty = (cy - r.top) / r.height;
      if (lastCX !== null && lastCY !== null) {
        const d = Math.hypot(cx - lastCX, cy - lastCY);
        energy = Math.min(1, energy + d / 220);
      }
      lastCX = cx;
      lastCY = cy;
    };
    const coarse = (() => {
      try {
        return window.matchMedia("(pointer: coarse)").matches;
      } catch {
        return false;
      }
    })();
    if (!coarse) window.addEventListener("pointermove", onMove, { passive: true });

    // Render one frame instead of running the rAF loop when animating would
    // cost more than it gives: reduced-motion, and any touch/small screen —
    // a continuous WebGL redraw is battery and jank on a phone, and the
    // pointer-tracking it feeds has no input there anyway. The backdrop still
    // paints; it just holds still. Matches SmoothScroll, which is desktop-only.
    let still = false;
    try {
      still =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia("(max-width: 767px)").matches ||
        window.matchMedia("(pointer: coarse)").matches;
    } catch {}

    let cleanupVis: (() => void) | undefined;
    const t0 = performance.now();
    let lastT = 0;
    let shown = false;
    let raf = 0;

    const frame = (t: number) => {
      resize();
      const dt = Math.min(0.1, Math.max(0.001, t - lastT));
      lastT = t;
      const k = 1 - Math.exp(-dt * 2.8);
      px += (tx - px) * k;
      py += (ty - py) * k;
      energy *= Math.exp(-dt * 1.5);
      const aspect = canvas.width / Math.max(1, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t % 3600);
      gl.uniform2f(uMouse, px * aspect, 1.0 - py);
      gl.uniform1f(uEnergy, energy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!shown) {
        shown = true;
        canvas.style.opacity = "1";
      }
    };

    let io: IntersectionObserver | null = null;

    if (still) {
      frame(21.4);
    } else {
      const step = (now: number) => {
        frame((now - t0) / 1000);
        raf = requestAnimationFrame(step);
      };
      const start = () => {
        if (!raf) raf = requestAnimationFrame(step);
      };
      const stop = () => {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      };

      // Only animate while the hero is actually on screen. Without this the
      // loop keeps redrawing behind the whole page — wasted GPU and, on a
      // weak integrated card, frames stolen from scrolling.
      io = new IntersectionObserver(
        ([e]) => (e.isIntersecting ? start() : stop()),
        { threshold: 0 }
      );
      io.observe(wrap);

      // Background tabs get nothing.
      const onVis = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVis);
      cleanupVis = () => document.removeEventListener("visibilitychange", onVis);

      start();
    }

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      cleanupVis?.();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1200ms] ease-in-out"
    />
  );
}
