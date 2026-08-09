"use client";
import { ReactLenis } from "lenis/react";

// Lenis automatically respects prefers-reduced-motion (falls back to native
// scroll), so no extra a11y handling is needed here.
const lenisOptions = {
  duration: 1.15,
  easing: (t) => 1 - Math.pow(1 - t, 3), // easeOutCubic
  smoothWheel: true,
  syncTouch: false,
  anchors: true,
};

export default function SmoothScroll({ children }) {
  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
}
