"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { types } from "@theatre/core";
import { useInView } from "react-intersection-observer";
import { useAnValues } from "./An";
import { cn, lerp, Store } from "@/lib/utils";
import { useMeasure, useScrollY, useStoreValue } from "@/lib/hooks";

class Grad {
  constructor(public x: number, public y: number, public z: number) {}
  dot2(x: number, y: number) {
    return this.x * x + this.y * y;
  }
  dot3(x: number, y: number, z: number) {
    return this.x * x + this.y * y + this.z * z;
  }
}

const P_TABLE = new Int32Array([
  151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194, 233, 7, 225, 140,
  36, 103, 30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190, 6, 148, 247, 120, 234,
  75, 0, 26, 197, 62, 94, 252, 219, 203, 117, 35, 11, 32, 57, 177, 33, 88, 237,
  149, 56, 87, 174, 20, 125, 136, 171, 168, 68, 175, 74, 165, 71, 134, 139, 48,
  27, 166, 77, 146, 158, 231, 83, 111, 229, 122, 60, 211, 133, 230, 220, 105,
  92, 41, 55, 46, 245, 40, 244, 102, 143, 54, 65, 25, 63, 161, 1, 216, 80, 73,
  209, 76, 132, 187, 208, 89, 18, 169, 200, 196, 135, 130, 116, 188, 159, 86,
  164, 100, 109, 198, 173, 186, 3, 64, 52, 217, 226, 250, 124, 123, 5, 202, 38,
  147, 118, 126, 255, 82, 85, 212, 207, 206, 59, 227, 47, 16, 58, 17, 182, 189,
  28, 42, 223, 183, 170, 213, 119, 248, 152, 2, 44, 154, 163, 70, 221, 153, 101,
  155, 167, 43, 172, 9, 129, 22, 39, 253, 19, 98, 108, 110, 79, 113, 224, 232,
  178, 185, 112, 104, 218, 246, 97, 228, 251, 34, 242, 193, 238, 210, 144, 12,
  191, 179, 162, 241, 81, 51, 145, 235, 249, 14, 239, 107, 49, 192, 214, 31,
  181, 199, 106, 157, 184, 84, 204, 176, 115, 121, 50, 45, 127, 4, 150, 254,
  138, 236, 205, 93, 222, 114, 67, 29, 24, 72, 243, 141, 128, 195, 78, 66, 215,
  61, 156, 180,
]);

const GRAD3 = [
  new Grad(1, 1, 0),
  new Grad(-1, 1, 0),
  new Grad(1, -1, 0),
  new Grad(-1, -1, 0),
  new Grad(1, 0, 1),
  new Grad(-1, 0, 1),
  new Grad(1, 0, -1),
  new Grad(-1, 0, -1),
  new Grad(0, 1, 1),
  new Grad(0, -1, 1),
  new Grad(0, 1, -1),
  new Grad(0, -1, -1),
];

const F3 = 1 / 3;
const G3 = 1 / 6;

class SimplexNoise {
  private perm = new Int32Array(512);
  private gradP: Grad[] = [];

  constructor(seed = 0) {
    let s = seed;
    if (s > 0 && s < 1) s *= 65536;
    s = Math.floor(s);
    if (s < 256) s |= s << 8;

    for (let i = 0; i < P_TABLE.length; i++) {
      const v = i & 1 ? P_TABLE[i] ^ (s & 255) : P_TABLE[i] ^ ((s >> 8) & 255);
      const g = GRAD3[v % 12];
      this.perm[i] = v;
      this.perm[i + 256] = v;
      this.gradP[i] = g;
      this.gradP[i + 256] = g;
    }
  }

  simplex3(xin: number, yin: number, zin: number) {
    let n0, n1, n2, n3;
    const s = (xin + yin + zin) * F3;
    const i = Math.floor(xin + s);
    const j = Math.floor(yin + s);
    const k = Math.floor(zin + s);
    const t = (i + j + k) * G3;
    const x0 = xin - i + t;
    const y0 = yin - j + t;
    const z0 = zin - k + t;

    let i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) {
      if (y0 >= z0) {
        i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0;
      } else if (x0 >= z0) {
        i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1;
      } else {
        i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1;
      }
    } else {
      if (y0 < z0) {
        i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1;
      } else if (x0 < z0) {
        i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1;
      } else {
        i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0;
      }
    }

    const x1 = x0 - i1 + G3;
    const y1 = y0 - j1 + G3;
    const z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2 * G3;
    const y2 = y0 - j2 + 2 * G3;
    const z2 = z0 - k2 + 2 * G3;
    const x3 = x0 - 1 + 3 * G3;
    const y3 = y0 - 1 + 3 * G3;
    const z3 = z0 - 1 + 3 * G3;

    const ii = i & 255;
    const jj = j & 255;
    const kk = k & 255;

    const gi0 = this.gradP[ii + this.perm[jj + this.perm[kk]]];
    const gi1 = this.gradP[ii + i1 + this.perm[jj + j1 + this.perm[kk + k1]]];
    const gi2 = this.gradP[ii + i2 + this.perm[jj + j2 + this.perm[kk + k2]]];
    const gi3 = this.gradP[ii + 1 + this.perm[jj + 1 + this.perm[kk + 1]]];

    let t0 = 0.5 - x0 * x0 - y0 * y0 - z0 * z0;
    if (t0 < 0) n0 = 0;
    else {
      t0 *= t0;
      n0 = t0 * t0 * gi0.dot3(x0, y0, z0);
    }

    let t1 = 0.5 - x1 * x1 - y1 * y1 - z1 * z1;
    if (t1 < 0) n1 = 0;
    else {
      t1 *= t1;
      n1 = t1 * t1 * gi1.dot3(x1, y1, z1);
    }

    let t2 = 0.5 - x2 * x2 - y2 * y2 - z2 * z2;
    if (t2 < 0) n2 = 0;
    else {
      t2 *= t2;
      n2 = t2 * t2 * gi2.dot3(x2, y2, z2);
    }

    let t3 = 0.5 - x3 * x3 - y3 * y3 - z3 * z3;
    if (t3 < 0) n3 = 0;
    else {
      t3 *= t3;
      n3 = t3 * t3 * gi3.dot3(x3, y3, z3);
    }

    return 32 * (n0 + n1 + n2 + n3);
  }
}

const polygonSchema = {
  polygon: types.compound(
    {
      tl: types.compound(
        { x: types.number(0, { label: "X" }), y: types.number(0, { label: "Y" }) },
        { label: "Top Left" }
      ),
      tr: types.compound(
        { x: types.number(100, { label: "X" }), y: types.number(0, { label: "Y" }) },
        { label: "Top Right" }
      ),
      bl: types.compound(
        { x: types.number(0, { label: "X" }), y: types.number(100, { label: "Y" }) },
        { label: "Bottom Left" }
      ),
      br: types.compound(
        { x: types.number(100, { label: "X" }), y: types.number(100, { label: "Y" }) },
        { label: "Bottom Right" }
      ),
    },
    { label: "Polygon Corner Vertices (%)" }
  ),
};

const scrollSpikeStore = new Store(0);

if (typeof window !== "undefined") {
  let prevTime: number | undefined;
  let rafId: number | undefined;

  const decay = (now: number) => {
    if (prevTime === undefined) prevTime = now;
    const dt = now - prevTime;
    prevTime = now;
    const next = Math.max(scrollSpikeStore.get() - 0.01 * dt, 0);
    if (next < 0.001) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = undefined;
      }
      prevTime = undefined;
    } else {
      rafId = requestAnimationFrame(decay);
    }
    scrollSpikeStore.set(next);
  };

  window.addEventListener(
    "scroll",
    () => {
      scrollSpikeStore.update((v) => Math.min(v + 0.003 * window.innerWidth, 50));
      if (!rafId) {
        prevTime = undefined;
        rafId = requestAnimationFrame(decay);
      }
    },
    { passive: true }
  );
}

export interface SpikeyOutlineProps {
  className?: string;
  name?: string;
  expansion?: number;
  frequency?: number;
  amplitude?: number;
  phaseOffset?: number;
  phaseScrollFrequency?: number;
  phaseTimeFrequency?: number;
  seed?: number;
  weight?: number;
}

export function SpikeyOutline({
  className,
  name = "spikey outline",
  expansion = 0.02,
  frequency = 0.02,
  amplitude = 50,
  phaseOffset = 0,
  phaseScrollFrequency = 0.002,
  phaseTimeFrequency = 0,
  seed = 1337,
  weight = 2,
}: SpikeyOutlineProps) {
  const { polygon } = useAnValues(name, polygonSchema);
  const poly = polygon ?? {
    tl: { x: 0, y: 0 },
    tr: { x: 100, y: 0 },
    bl: { x: 0, y: 100 },
    br: { x: 100, y: 100 },
  };

  const { width = 0, height = 0, ref: measureRef } = useMeasure<SVGSVGElement>();
  const { ref: inViewRef, inView } = useInView();

  const expand = Math.max(width, height) * expansion;

  const corners = useMemo(
    () => ({
      tl: { x: (poly.tl.x / 100) * width - expand, y: (poly.tl.y / 100) * height - expand },
      tr: { x: (poly.tr.x / 100) * width + expand, y: (poly.tr.y / 100) * height - expand },
      bl: { x: (poly.bl.x / 100) * width - expand, y: (poly.bl.y / 100) * height + expand },
      br: { x: (poly.br.x / 100) * width + expand, y: (poly.br.y / 100) * height + expand },
    }),
    [poly, width, height, expand]
  );

  const noiseX = useMemo(() => new SimplexNoise(seed), [seed]);
  const noiseY = useMemo(() => new SimplexNoise(seed + 6969), [seed]);

  const displace = useCallback(
    (pt: { x: number; y: number }, phase: number, amp: number) => ({
      x: pt.x + noiseX.simplex3(pt.x, pt.y, phase) * amp,
      y: pt.y + noiseY.simplex3(pt.x, pt.y, phase) * amp,
    }),
    [noiseX, noiseY]
  );

  const basePoints = useMemo(() => {
    const edges: [{ x: number; y: number }, { x: number; y: number }][] = [
      [corners.bl, corners.tl],
      [corners.tl, corners.tr],
      [corners.tr, corners.br],
      [corners.br, corners.bl],
    ];
    return edges
      .map(([a, b]) => {
        const count = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) * frequency);
        return Array.from({ length: count }, (_, idx) => ({
          x: lerp(idx / count, a.x, b.x),
          y: lerp(idx / count, a.y, b.y),
        }));
      })
      .flat();
  }, [corners, frequency]);

  const [phase, setPhase] = useState(0);
  const [timePhase, setTimePhase] = useState(0);
  const spikeBoost = useStoreValue(scrollSpikeStore, {
    enabled: phaseScrollFrequency !== 0 && inView,
  });
  const scrollY = useScrollY({
    enabled: phaseScrollFrequency !== 0 && inView,
  });

  useEffect(() => {
    setPhase(
      phaseOffset +
        timePhase +
        (phaseScrollFrequency === 0 ? 0 : scrollY * phaseScrollFrequency)
    );
  }, [phaseOffset, phaseScrollFrequency, scrollY, timePhase]);

  useEffect(() => {
    if (phaseTimeFrequency === 0) return;
    let prev = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const dt = now - prev;
      prev = now;
      setTimePhase((p) => p + phaseTimeFrequency * dt);
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [phaseTimeFrequency]);

  const points = useMemo(
    () => basePoints.map((pt) => displace(pt, phase, amplitude + spikeBoost)),
    [basePoints, displace, amplitude, phase, spikeBoost]
  );

  const setRefs = useCallback(
    (node: SVGSVGElement | null) => {
      measureRef(node);
      inViewRef(node);
    },
    [measureRef, inViewRef]
  );

  return (
    <svg
      ref={setRefs}
      className={cn("text-bg-1", className)}
      viewBox={`0 0 ${width} ${height}`}
      overflow="visible"
    >
      {points.length > 0 && (
        <path
          d={`${points
            .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x},${pt.y}`)
            .join(" ")} L ${points[0].x},${points[0].y} Z`}
          fill="none"
          stroke="currentColor"
          strokeWidth={weight}
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  );
}
