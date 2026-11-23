"use client";

import { useEffect, useState } from "react";

import { ShaderHero } from "@/components/shader-hero";
import { withBase } from "@/lib/site";

/*
 * Hero background, in three tiers:
 *   1. Desktop with real GPU acceleration → ShaderHero, a single-pass WebGL
 *      canvas (Swirl + ChromaFlow + FlutedGlass + FilmGrain in one fragment
 *      shader), animated and pointer-reactive.
 *   2. Phones and small screens → a build-time still of that exact shader
 *      (public/images/hero-shader.webp), rendered straight from the markup.
 *   3. No WebGL, or software rasterisation → the CSS gradient/blob/flute layers
 *      below stand on their own.
 *
 * There used to be a fourth tier above these that lazy-loaded the `shaders`
 * WebGPU package for the same look. It was removed: that import pulled 3.18MB
 * of JavaScript (714KB gzipped) on any desktop with a GPU — more than twice the
 * entire rest of the site's JS — to draw a background. The WebGL pass here is
 * the same artwork at zero additional download, and it is also what the mobile
 * still was rendered from, so the two tiers now match exactly.
 */

export function HeroBackdrop() {
  // "css" until we know the device can drive the canvas well.
  const [mode, setMode] = useState<"css" | "webgl">("css");

  useEffect(() => {
    // Phones never create a GPU context at all. Measured on a mobile viewport,
    // spinning up WebGL and compiling the fragment shader is a ~250ms blocking
    // task — for a background. They get the same artwork from the pre-rendered
    // still in the markup below, which costs one 48KB image.
    const heavyOk = (() => {
      try {
        return !(
          window.matchMedia("(max-width: 767px)").matches ||
          window.matchMedia("(pointer: coarse)").matches ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        );
      } catch {
        return true;
      }
    })();
    if (!heavyOk) return;

    // Machines with no GPU acceleration — VMs, remote desktop, old laptops,
    // anything on Chrome's GPU blocklist — rasterise WebGL on the CPU via
    // SwiftShader/llvmpipe. Running a per-pixel fragment shader every frame
    // there pins a core and destroys scrolling, so they stay on the CSS tier.
    const softwareRenderer = (() => {
      try {
        const probeCanvas = document.createElement("canvas");
        const gl = probeCanvas.getContext("webgl") as WebGLRenderingContext | null;
        if (!gl) return true;
        const dbg = gl.getExtension("WEBGL_debug_renderer_info");
        if (!dbg) return false;
        const name = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "");
        return /swiftshader|llvmpipe|software|basic render/i.test(name);
      } catch {
        return false;
      }
    })();
    if (softwareRenderer) return;

    // Wait for the main thread to go quiet before creating a GPU context and
    // compiling the shader. The CSS gradient underneath is the designed
    // fallback, and the canvas cross-fades in when ready.
    let cancelled = false;
    const activate = () => {
      if (!cancelled) setMode("webgl");
    };
    const ric = (
      window as unknown as {
        requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      }
    ).requestIdleCallback;
    const handle = ric ? ric(activate, { timeout: 1500 }) : window.setTimeout(activate, 300);

    return () => {
      cancelled = true;
      const cic = (window as unknown as { cancelIdleCallback?: (h: number) => void })
        .cancelIdleCallback;
      if (ric && cic) cic(handle);
      else window.clearTimeout(handle);
    };
  }, []);

  const shaderLive = mode !== "css";
  // blob/flute layers fade away once the canvas covers them (original behavior)
  const fallbackCls = `max-md:hidden transition-opacity duration-[1200ms] ${shaderLive ? "opacity-0" : ""}`;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[#F2F2F0] to-[#EAEAE8]" />

      {/* Mobile: the same shader, rendered to an image at build time from the
          identical GLSL at t=21.4. Phones get the look with none of the cost —
          no GPU context, no shader compile, no rAF loop. It is plain CSS in the
          initial HTML, so it paints with the document instead of waiting on JS
          the way the desktop canvas does. Regenerate it whenever FRAG changes. */}
      <div
        className="absolute inset-0 bg-cover bg-center md:hidden"
        style={{ backgroundImage: `url(${withBase("/images/hero-shader.webp")})` }}
      />
      <div
        className={`animate-blob-a absolute -top-[22%] -right-[12%] size-[60vw] rounded-full blur-[40px] ${fallbackCls}`}
        style={{ background: "radial-gradient(circle, rgba(61,92,255,0.17), rgba(61,92,255,0) 62%)" }}
      />
      <div
        className={`animate-blob-b absolute -bottom-[25%] -left-[14%] size-[55vw] rounded-full blur-[48px] ${fallbackCls}`}
        style={{ background: "radial-gradient(circle, rgba(61,92,255,0.10), rgba(61,92,255,0) 60%)" }}
      />
      <div
        className={`animate-blob-c absolute top-[18%] left-[22%] size-[46vw] rounded-full blur-[30px] ${fallbackCls}`}
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.9), rgba(255,255,255,0) 65%)" }}
      />
      <div
        className={`absolute inset-y-0 -left-[10%] w-[120%] opacity-50 max-md:hidden ${shaderLive ? "opacity-0!" : ""} transition-opacity duration-[1200ms]`}
        style={{
          background:
            "repeating-linear-gradient(121deg,rgba(255,255,255,0.55) 0px,rgba(255,255,255,0.55) 1.5px,rgba(255,255,255,0) 1.5px,rgba(255,255,255,0) 13px),repeating-linear-gradient(121deg,rgba(14,17,22,0.03) 0px,rgba(14,17,22,0.03) 1px,rgba(14,17,22,0) 1px,rgba(14,17,22,0) 13px)",
        }}
      />
      <div className="bg-grain absolute inset-0 opacity-5" />
      {mode === "webgl" && (
        <div className="absolute inset-0">
          <ShaderHero />
        </div>
      )}
    </div>
  );
}
