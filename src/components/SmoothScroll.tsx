"use client";

import { useEffect } from "react";
import { startLenis, stopLenis } from "@/lib/lenis";

/**
 * Owns the global Lenis lifecycle. Mount once at the app root.
 * Strict Mode is handled by a ref-count inside start/stopLenis.
 */
export function SmoothScroll() {
  useEffect(() => {
    startLenis();
    return () => stopLenis();
  }, []);

  return null;
}
