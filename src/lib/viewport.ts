"use client";

import { Store } from "./utils";

export const viewportStore = new Store<{ width: number; height: number }>({
  width: typeof window !== "undefined" ? window.innerWidth : 1440,
  height: typeof window !== "undefined" ? window.innerHeight : 900,
});

if (typeof document !== "undefined") {
  const probe = document.createElement("div");
  Object.assign(probe.style, {
    visibility: "hidden",
    position: "fixed",
    top: "0",
    left: "0",
    width: "100lvw",
    height: "100lvh",
    pointerEvents: "none",
    zIndex: "-1",
  });
  document.body.appendChild(probe);
  new ResizeObserver((entries) => {
    const [entry] = entries;
    if (entry) {
      viewportStore.set({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    }
  }).observe(probe);
}
