/**
 * One-shot gate between the intro curtain and the hero entrance.
 *
 * The curtain and the hero live in different trees (the curtain must sit
 * outside #smooth-wrapper to stay fixed), so they hand off through this
 * module rather than through props. Both import the same module instance,
 * so the promise is shared.
 */

let resolveIntro: (() => void) | undefined;

export const introReady = new Promise<void>((resolve) => {
  resolveIntro = resolve;
});

export function finishIntro() {
  resolveIntro?.();
  resolveIntro = undefined;
}

// Safety net: if the curtain never mounts (a route that doesn't render it, an
// error before its effect runs), the hero must still animate rather than stay
// stuck at opacity 0. Cheap insurance against a whole class of bug.
if (typeof window !== "undefined") {
  setTimeout(finishIntro, 3000);
}

/** sessionStorage key — the curtain is a first-impression, not a toll booth. */
export const INTRO_SEEN = "intagrit:intro-seen";
