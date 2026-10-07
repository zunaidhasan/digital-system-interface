"use client";

import { useSyncExternalStore } from "react";

function subscribeToMedia(query: string) {
  return (onChange: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  };
}

/** SSR-safe subscription to prefers-reduced-motion. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeToMedia("(prefers-reduced-motion: reduce)"),
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** SSR-safe subscription to a fine pointer (mouse/trackpad). */
export function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeToMedia("(hover: hover) and (pointer: fine)"),
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false,
  );
}
