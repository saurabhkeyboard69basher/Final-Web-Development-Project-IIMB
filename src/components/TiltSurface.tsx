"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { types } from "@theatre/core";
import { useAnValues } from "./An";
import { viewportStore } from "@/lib/viewport";
import { cn, remap } from "@/lib/utils";
import { useStoreValue } from "@/lib/hooks";

const tiltSchema = {
  tilt: types.number(100, { label: "Tilt %", range: [0, 100] }),
};

function useHasFinePointer(enabled = true) {
  const [fine, setFine] = useState(true);
  useEffect(() => {
    if (!enabled) return;
    const mq = window.matchMedia("(pointer:fine)");
    setFine(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFine(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [enabled]);
  return fine;
}

export interface TiltSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  amplitude?: number;
  enabled?: boolean | "auto";
}

export function TiltSurface({
  className,
  children,
  name = "tilt surface",
  amplitude = 0.05,
  enabled = "auto",
  ...rest
}: TiltSurfaceProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { width, height } = useStoreValue(viewportStore);
  const { tilt = 100 } = useAnValues(name, tiltSchema);
  const ref = useRef<HTMLDivElement>(null);
  const hasFinePointer = useHasFinePointer(enabled === "auto");

  useEffect(() => {
    const onMove = (e: MouseEvent) =>
      setPointer({ x: e.clientX, y: e.clientY });
    const onLeave = () => setPointer({ x: 0, y: 0 });

    if (!enabled || (enabled === "auto" && !hasFinePointer)) {
      onLeave();
      return;
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, hasFinePointer]);

  useEffect(() => {
    const el = ref.current;
    if (!el || width === 0 || height === 0) return;
    const factor = amplitude * (tilt / 100);
    const rx = remap(pointer.y, 0, height, -180, 180) * factor;
    const ry = remap(pointer.x, 0, width, 180, -180) * factor;
    const tx = remap(pointer.x, 0, width, 10, -10) * factor;
    const ty = remap(pointer.y, 0, height, 50, -50) * factor;
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateX(${tx}%) translateY(${ty}%)`;
  }, [amplitude, pointer.x, pointer.y, tilt, width, height]);

  const mergedClassName = useMemo(
    () => cn("transition-transform duration-1000 ease-out", className),
    [className]
  );

  return (
    <div ref={ref} className={mergedClassName} {...rest}>
      {children}
    </div>
  );
}
