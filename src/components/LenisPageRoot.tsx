"use client";

import React, { createContext, memo, useContext, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import Lenis, { type LenisOptions } from "lenis";

export const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

interface LenisPageRootProps extends LenisOptions {
  children: React.ReactNode;
  preventSelectors?: string[];
}

export const LenisPageRoot = memo(function LenisPageRoot({
  children,
  preventSelectors = [],
  prevent,
  ...options
}: LenisPageRootProps) {
  const pathname = usePathname();

  const lenis = useMemo(() => {
    if (typeof window === "undefined") return null;
    return new Lenis({
      ...options,
      prevent: (node: HTMLElement) => {
        const matchedSelector =
          "matches" in node &&
          typeof node.matches === "function" &&
          preventSelectors.some((sel) => node.matches(sel));
        const customPrevent =
          typeof prevent === "function" ? prevent(node) : Boolean(prevent);
        return Boolean(matchedSelector || customPrevent);
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!lenis) return;
    let rafId = requestAnimationFrame(function raf(time) {
      rafId = requestAnimationFrame(raf);
      lenis.raf(time);
    });
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [lenis]);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
});
