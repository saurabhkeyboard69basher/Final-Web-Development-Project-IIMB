"use client";

import { getProject, type ISheet } from "@theatre/core";
import theatreState from "@/data/theatre-state.json";
import { viewportStore } from "./viewport";

let cachedSheet: ISheet | null = null;
let listenersBound = false;

export function getMainSheet(): ISheet {
  if (!cachedSheet) {
    const project = getProject("main", { state: theatreState as any });
    cachedSheet = project.sheet("main");
  }

  if (typeof window !== "undefined" && !listenersBound) {
    listenersBound = true;
    const syncPosition = () => {
      if (!cachedSheet) return;
      const vh = viewportStore.get().height || window.innerHeight || 1;
      cachedSheet.sequence.position = window.scrollY / vh;
    };
    window.addEventListener("scroll", syncPosition, { passive: true });
    viewportStore.subscribeLazy(syncPosition);
    syncPosition();
  }

  return cachedSheet;
}
