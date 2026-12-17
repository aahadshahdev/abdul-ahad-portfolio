"use client";

import { useSyncExternalStore } from "react";

let cachedWebGLSupport: boolean | null = null;

function detectWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) {
    return cachedWebGLSupport;
  }

  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl");

    cachedWebGLSupport = Boolean(context);
  } catch {
    cachedWebGLSupport = false;
  }

  return cachedWebGLSupport;
}

const emptySubscribe = () => () => {};

/**
 * Detects whether WebGL rendering is available in the current browser context.
 * Returns `null` during SSR before client hydration completes.
 */
export function useWebGLSupport(): boolean | null {
  return useSyncExternalStore(
    emptySubscribe,
    detectWebGLSupport,
    () => null
  );
}
