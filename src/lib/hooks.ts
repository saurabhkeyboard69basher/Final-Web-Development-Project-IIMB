"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Store, StoreSupply } from "./utils";

export function useStoreValue<T>(
  store: Store<T> | StoreSupply<T>,
  { enabled = true }: { enabled?: boolean } = {}
): T {
  const [val, setVal] = useState<T>(() => store.get());

  useEffect(() => {
    if (!enabled) return;
    setVal(store.get());
    return store.subscribeLazy((next) => {
      setVal(next);
    });
  }, [store, enabled]);

  return val;
}

export function useStoreState<T>(
  store: Store<T>,
  { enabled = true }: { enabled?: boolean } = {}
): [T, (next: T) => void] {
  const val = useStoreValue(store, { enabled });
  const set = useCallback(
    (next: T) => {
      store.set(next);
    },
    [store]
  );
  return [val, set];
}

export function useScrollY({ enabled = true }: { enabled?: boolean } = {}): number {
  const [y, setY] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      setY(window.pageYOffset);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);

  return y;
}

export function useScrollDir({ threshold = 10 }: { threshold?: number } = {}): number {
  const [dir, setDir] = useState<"up" | "down" | "still">("still");
  const ticking = useRef(false);
  const lastY = useRef(0);
  const thr = Math.max(0, threshold);

  const update = useCallback(() => {
    const y = window.scrollY;
    if (Math.abs(y - lastY.current) >= thr) {
      setDir(y > lastY.current ? "down" : "up");
      lastY.current = Math.max(0, y);
    }
    ticking.current = false;
  }, [thr]);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(update);
        ticking.current = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [update]);

  return dir === "down" ? 1 : -1;
}

export function useMeasure<T extends Element = HTMLElement>() {
  const [rect, setRect] = useState({ width: 0, height: 0 });
  const [node, setNode] = useState<T | null>(null);

  const ref = useCallback((el: T | null) => {
    setNode(el);
  }, []);

  useEffect(() => {
    if (!node) return;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setRect({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    ro.observe(node);
    return () => ro.disconnect();
  }, [node]);

  return { width: rect.width, height: rect.height, ref };
}
