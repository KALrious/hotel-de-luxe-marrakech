import type Lenis from "lenis";

// Single shared Lenis instance (the site's only smooth-scroll engine).
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}
