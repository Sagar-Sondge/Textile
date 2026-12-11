import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// jsdom lacks these browser APIs that framer-motion / the app use
class IO {
  constructor(cb) { this.cb = cb; }
  observe(el) { this.cb([{ isIntersecting: true, intersectionRatio: 1, target: el }], this); }
  unobserve() {} disconnect() {} takeRecords() { return []; }
}
window.IntersectionObserver = IO;
window.scrollTo = vi.fn();
window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
