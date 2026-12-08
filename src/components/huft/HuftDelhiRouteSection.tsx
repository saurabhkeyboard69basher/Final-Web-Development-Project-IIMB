"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Map,
  MapControls,
  MapGeoJSON,
  MapMarker,
  MapRoute,
  MarkerContent,
  MarkerPopup,
  RouteMarker,
  RouteProgress,
  type MapRef,
} from "@/components/ui/map";
import { MapPin } from "lucide-react";
import { Button } from "@/components/base-ui/button";
import { assetUrl, cn } from "@/lib/utils";

const DELHI_STORE = {
  name: "HUFT Flagship · Select Citywalk",
  address: "District Centre, Saket, New Delhi 110017",
  lng: 77.219,
  lat: 28.5286,
};

interface PresetOrigin {
  label: string;
  shortLabel: string;
  lng: number;
  lat: number;
}

const PRESET_ORIGINS: PresetOrigin[] = [
  { label: "Connaught Place, Delhi", shortLabel: "Connaught Place", lng: 77.2167, lat: 28.6315 },
  { label: "Cyber Hub, Gurugram", shortLabel: "Gurugram", lng: 77.0895, lat: 28.495 },
  { label: "Sector 18, Noida", shortLabel: "Noida", lng: 77.326, lat: 28.5708 },
  { label: "Jaipur, Rajasthan", shortLabel: "Jaipur", lng: 75.7873, lat: 26.9124 },
  { label: "Chandigarh", shortLabel: "Chandigarh", lng: 76.7794, lat: 30.7333 },
];

type AnimPhase = "idle" | "zoom-in" | "traveling" | "zoom-out";

function haversineKm(a: [number, number], b: [number, number]) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b[1] - a[1]);
  const dLng = toRad(b[0] - a[0]);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function buildFallbackCurve(
  start: [number, number],
  end: [number, number],
  steps = 80
): [number, number][] {
  const pts: [number, number][] = [];
  const midLng = (start[0] + end[0]) / 2 + (end[1] - start[1]) * 0.06;
  const midLat = (start[1] + end[1]) / 2 - (end[0] - start[0]) * 0.06;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    pts.push([
      inv * inv * start[0] + 2 * inv * t * midLng + t * t * end[0],
      inv * inv * start[1] + 2 * inv * t * midLat + t * t * end[1],
    ]);
  }
  return pts;
}

/** Build cumulative arc-length table so camera movement is continuous and wobble-free */
function buildArcTable(pts: [number, number][]) {
  const cum: number[] = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0];
    const dy = pts[i][1] - pts[i - 1][1];
    total += Math.hypot(dx, dy);
    cum.push(total);
  }
  return { cum, total: total || 1 };
}

function sampleAtFraction(
  pts: [number, number][],
  cum: number[],
  total: number,
  t: number
): [number, number] {
  if (t <= 0) return pts[0];
  if (t >= 1) return pts[pts.length - 1];
  const target = t * total;
  let lo = 0;
  let hi = cum.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (cum[mid] <= target) lo = mid;
    else hi = mid;
  }
  const segLen = cum[hi] - cum[lo] || 1;
  const localT = (target - cum[lo]) / segLen;
  return [
    pts[lo][0] + (pts[hi][0] - pts[lo][0]) * localT,
    pts[lo][1] + (pts[hi][1] - pts[lo][1]) * localT,
  ];
}

export function HuftDelhiRouteSection() {
  const mapRef = useRef<MapRef>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [query, setQuery] = useState("Jaipur, Rajasthan");
  const [origin, setOrigin] = useState<{
    label: string;
    coords: [number, number];
  }>({
    label: "Jaipur, Rajasthan",
    coords: [75.7873, 26.9124],
  });
  const [routeCoords, setRouteCoords] = useState<[number, number][]>(() =>
    buildFallbackCurve([75.7873, 26.9124], [DELHI_STORE.lng, DELHI_STORE.lat])
  );
  const [distanceKm, setDistanceKm] = useState<number>(() =>
    Math.round(haversineKm([75.7873, 26.9124], [DELHI_STORE.lng, DELHI_STORE.lat]))
  );
  const [progress, setProgress] = useState<number>(1);
  const [phase, setPhase] = useState<AnimPhase>("idle");
  const [statusError, setStatusError] = useState<string | null>(null);
  const [loadingRoute, setLoadingRoute] = useState(false);

  const cancelAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => () => cancelAnimation(), [cancelAnimation]);

  const runThreePhaseAnimation = useCallback(
    (pts: [number, number][], startPt: [number, number]) => {
      cancelAnimation();
      const map = mapRef.current;
      if (!map || pts.length < 2) return;

      const dist = haversineKm(startPt, [DELHI_STORE.lng, DELHI_STORE.lat]);
      const zoomInLevel = dist < 45 ? 13.0 : 10.4;
      const travelZoom = dist < 45 ? 12.2 : 8.8;
      // Fixed gentle 3D camera angle throughout travel -> zero wobble
      const steadyPitch = 52;
      const steadyBearing = -8;

      const { cum, total } = buildArcTable(pts);

      // Phase 1: Smooth 3D zoom-in on user's starting location (medium pace)
      setPhase("zoom-in");
      setProgress(0);
      map.flyTo({
        center: startPt,
        zoom: zoomInLevel,
        pitch: steadyPitch,
        bearing: steadyBearing,
        duration: 1850,
        essential: true,
      });

      // Phase 2: Steady, wobble-free 3D camera glide following the route
      timerRef.current = setTimeout(() => {
        setPhase("traveling");
        const startTime = performance.now();
        const durationMs = 8200; // Medium-slow smooth pace

        const tick = (now: number) => {
          const rawT = Math.min(1, (now - startTime) / durationMs);
          // Smooth sine easing for constant, gentle velocity
          const eased = -(Math.cos(Math.PI * rawT) - 1) / 2;

          setProgress(eased);

          const pos = sampleAtFraction(pts, cum, total, eased);
          // Gentle zoom blend from zoomInLevel -> travelZoom -> zoomInLevel-0.6
          const currentZoom =
            zoomInLevel + (travelZoom - zoomInLevel) * Math.sin(Math.PI * eased);

          map.jumpTo({
            center: pos,
            zoom: currentZoom,
            pitch: steadyPitch,
            bearing: steadyBearing,
          });

          if (rawT < 1) {
            rafRef.current = requestAnimationFrame(tick);
          } else {
            // Phase 3: Smooth zoom-out to frame the entire plotted route
            setPhase("zoom-out");
            const lngs = pts.map((p) => p[0]);
            const lats = pts.map((p) => p[1]);
            map.fitBounds(
              [
                [Math.min(...lngs), Math.min(...lats)],
                [Math.max(...lngs), Math.max(...lats)],
              ],
              {
                padding: { top: 85, bottom: 85, left: 85, right: 85 },
                pitch: 36,
                bearing: 0,
                duration: 2100,
              }
            );
          }
        };

        rafRef.current = requestAnimationFrame(tick);
      }, 2050);
    },
    [cancelAnimation]
  );

  const resolveAndAnimate = useCallback(
    async (inputLabel: string, presetCoords?: [number, number]) => {
      setStatusError(null);
      setLoadingRoute(true);
      let startCoords = presetCoords;
      let resolvedLabel = inputLabel;

      try {
        if (!startCoords) {
          const matchedPreset = PRESET_ORIGINS.find((p) =>
            p.label.toLowerCase().includes(inputLabel.trim().toLowerCase())
          );
          if (matchedPreset) {
            startCoords = [matchedPreset.lng, matchedPreset.lat];
            resolvedLabel = matchedPreset.label;
          } else {
            const geoRes = await fetch(
              `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
                inputLabel.trim()
              )}`
            );
            const geoData = (await geoRes.json()) as Array<{
              lon: string;
              lat: string;
              display_name: string;
            }>;
            if (!geoData?.length) {
              setStatusError(
                "Could not find that location. Try a city or landmark like Jaipur or Gurugram."
              );
              setLoadingRoute(false);
              return;
            }
            startCoords = [
              parseFloat(geoData[0].lon),
              parseFloat(geoData[0].lat),
            ];
            resolvedLabel = geoData[0].display_name.split(",").slice(0, 2).join(",");
          }
        }

        let pts = buildFallbackCurve(startCoords, [
          DELHI_STORE.lng,
          DELHI_STORE.lat,
        ]);
        let km = Math.round(
          haversineKm(startCoords, [DELHI_STORE.lng, DELHI_STORE.lat])
        );

        try {
          const osrmRes = await fetch(
            `https://router.project-osrm.org/route/v1/driving/${startCoords[0]},${startCoords[1]};${DELHI_STORE.lng},${DELHI_STORE.lat}?overview=full&geometries=geojson`
          );
          const osrmData = (await osrmRes.json()) as {
            routes?: Array<{
              distance: number;
              geometry: { coordinates: [number, number][] };
            }>;
          };
          const first = osrmData?.routes?.[0];
          if (first?.geometry?.coordinates?.length) {
            pts = first.geometry.coordinates;
            km = Math.round(first.distance / 1000);
          }
        } catch {
          // Keep smooth fallback curve if OSRM is unreachable
        }

        setOrigin({ label: resolvedLabel, coords: startCoords });
        setRouteCoords(pts);
        setDistanceKm(km);
        setLoadingRoute(false);
        runThreePhaseAnimation(pts, startCoords);
      } catch {
        setStatusError("Unable to look up that location right now.");
        setLoadingRoute(false);
      }
    },
    [runThreePhaseAnimation]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    resolveAndAnimate(query);
  };

  const phaseLabel =
    phase === "zoom-in"
      ? `Zooming in on ${origin.label}`
      : phase === "traveling"
        ? `Following route to HUFT Delhi · ${distanceKm} km`
        : phase === "zoom-out"
          ? `Full route · ${distanceKm} km to HUFT Delhi`
          : `${distanceKm} km from ${origin.label} to HUFT Delhi`;

  return (
    <div
      id="huft-delhi-route"
      className="bg-[#141213] px-5 pt-20 pb-24 text-[#EAE8E1] md:px-10 md:pt-24 md:pb-28"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <h2 className="font-display text-5xl font-normal leading-[0.92] tracking-normal md:text-7xl">
              Route to HUFT Delhi
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#EAE8E1]/75 md:text-base">
              Enter your starting location to trace the journey straight to our
              flagship Delhi store at Select Citywalk, Saket.
            </p>
          </div>

          {/* Editorial MotionSites-inspired input & underline city selector */}
          <div className="md:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 border-b border-white/25 pb-3 sm:flex-row sm:items-center"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type your city or neighbourhood"
                aria-label="Your starting location"
                className="flex-1 bg-transparent py-2 text-base font-medium text-white placeholder:text-white/40 focus:outline-none md:text-lg"
              />
              <Button
                type="submit"
                disabled={loadingRoute}
                variant="crimson"
                size="lg"
                className="shrink-0"
              >
                {loadingRoute ? "Plotting..." : "Trace Route →"}
              </Button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
              {PRESET_ORIGINS.map((preset) => {
                const isActive = origin.label === preset.label;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setQuery(preset.label);
                      resolveAndAnimate(preset.label, [preset.lng, preset.lat]);
                    }}
                    className={cn(
                      "border-b pb-0.5 transition-colors",
                      isActive
                        ? "border-[#B91C32] text-white"
                        : "border-transparent text-white/55 hover:text-white"
                    )}
                  >
                    {preset.shortLabel}
                  </button>
                );
              })}
            </div>

            {statusError && (
              <p className="mt-2 text-xs font-medium text-[#ff8a9b]">
                {statusError}
              </p>
            )}
          </div>
        </div>

        {/* Status Bar + Replay */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm font-medium text-[#EAE8E1]/90">
            <span className="inline-block h-2 w-2 rounded-full bg-[#B91C32]" />
            <span>{phaseLabel}</span>
          </div>
          <button
            type="button"
            onClick={() => runThreePhaseAnimation(routeCoords, origin.coords)}
            className="border-b border-white/30 pb-0.5 text-xs font-medium text-white/85 transition hover:border-[#B91C32] hover:text-white"
          >
            Replay route
          </button>
        </div>

        {/* 3D MapLibre Route Canvas */}
        <div className="relative mt-4 h-[430px] overflow-hidden rounded-2xl border border-white/15 shadow-2xl md:h-[520px]">
          <Map
            ref={mapRef}
            theme="dark"
            center={[78.5, 23.8]}
            zoom={4.1}
            pitch={36}
            bearing={-4}
            className="h-full w-full"
          >
            <MapControls showZoom showLocate showFullscreen />

            {/* Full Official India Boundary (including complete Jammu & Kashmir and Ladakh) */}
            <MapGeoJSON
              data={assetUrl("/huft/india-full-boundary.geojson")}
              fillPaint={{ "fill-color": "#B91C32", "fill-opacity": 0.07 }}
              linePaint={{
                "line-color": "#EAE8E1",
                "line-width": 1.8,
                "line-opacity": 0.72,
              }}
            />

            <MapRoute
              coordinates={routeCoords}
              progress={progress}
              color="rgba(255,255,255,0.22)"
              width={4}
            >
              <RouteProgress color="#B91C32" width={6} />
              <RouteMarker at={progress}>
                <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#B91C32] shadow-[0_0_18px_rgba(185,28,50,0.9)]" />
              </RouteMarker>
            </MapRoute>

            {/* User Origin Marker */}
            <MapMarker longitude={origin.coords[0]} latitude={origin.coords[1]}>
              <MarkerContent>
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#141213] text-white shadow-lg">
                  <MapPin className="h-4 w-4" />
                </div>
              </MarkerContent>
              <MarkerPopup>
                <div className="p-1 font-sans text-xs font-bold text-[#141213]">
                  Start: {origin.label}
                </div>
              </MarkerPopup>
            </MapMarker>

            {/* Delhi Flagship Store Marker */}
            <MapMarker longitude={DELHI_STORE.lng} latitude={DELHI_STORE.lat}>
              <MarkerContent>
                <div className="flex items-center gap-1.5 rounded-full border-2 border-white bg-[#B91C32] px-3 py-1 text-xs font-bold text-white shadow-xl">
                  <MapPin className="h-3.5 w-3.5" />
                  HUFT Delhi
                </div>
              </MarkerContent>
              <MarkerPopup>
                <div className="p-1 font-sans text-[#141213]">
                  <div className="text-xs font-bold text-[#B91C32]">
                    {DELHI_STORE.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#141213]/75">
                    {DELHI_STORE.address}
                  </div>
                </div>
              </MarkerPopup>
            </MapMarker>
          </Map>
        </div>
      </div>
    </div>
  );
}
