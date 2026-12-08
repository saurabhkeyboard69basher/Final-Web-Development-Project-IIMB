"use client";

import React, { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { cn, Store } from "@/lib/utils";
import { useScrollDir, useScrollY, useStoreValue } from "@/lib/hooks";
import { useLenis } from "../LenisPageRoot";

interface WaypointEntry {
  title?: string;
  hide?: boolean;
  y: number;
}

const waypointsStore = new Store<Record<string, WaypointEntry>>({});
const refreshStore = new Store<Record<string, never>>({});

export function triggerWaypointRefresh() {
  refreshStore.set({});
}

export function useStoryWaypoint(
  title: string | null,
  { enabled = true, edge = "top" }: { enabled?: boolean; edge?: "top" | "bottom" } = {}
) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [tick, setTick] = useState<Record<string, never>>({});
  const refreshSignal = useStoreValue(refreshStore.supply);
  const id = useMemo(() => (el?.id ? `#${el.id}` : undefined), [el]);
  const [y, setY] = useState(0);

  useEffect(() => {
    if (!enabled || !el) return;
    const measure = () => {
      setY(el.getBoundingClientRect()[edge] + window.scrollY);
    };
    const onResize = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(measure);
      });
    };
    measure();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [enabled, el, edge, tick, refreshSignal]);

  useEffect(() => {
    if (!el) return;
    if (!id) throw new Error("Story waypoint has no id");
    waypointsStore.update((prev) => ({
      ...prev,
      [id]: {
        ...(title ? { title } : { hide: true }),
        y,
      },
    }));
  }, [y, title, id, el]);

  useEffect(() => {
    return () => {
      if (!id) return;
      waypointsStore.update((prev) =>
        Object.fromEntries(Object.entries(prev).filter(([key]) => key !== id))
      );
    };
  }, [id]);

  return {
    ref: setEl,
    refresh: useCallback(() => setTick({}), []),
  };
}

export function StoryWaypointIndicator({ className }: { className?: string }) {
  const scrollDir = useScrollDir();
  const scrollY = useScrollY();
  const waypoints = useStoreValue(waypointsStore);
  const [activeId, setActiveId] = useState<string | undefined>();
  const lenis = useLenis();

  const sortedEntries = useMemo(
    () => Object.entries(waypoints).sort(([, a], [, b]) => a.y - b.y),
    [waypoints]
  );

  const computedActiveId = useMemo(() => {
    const found = sortedEntries.find((_, idx, arr) => {
      if (idx >= arr.length - 1) return true;
      const [, next] = arr[idx + 1];
      return !(Math.floor(next.y) <= Math.floor(scrollY + 0.5));
    });
    return found?.[0];
  }, [sortedEntries, scrollY]);

  const visibleWaypoints = useMemo(
    () => sortedEntries.filter(([, wp]) => "title" in wp),
    [sortedEntries]
  );

  useEffect(() => {
    setActiveId(computedActiveId);
  }, [computedActiveId]);

  const isHidden = Boolean(activeId && waypoints[activeId] && "hide" in waypoints[activeId]);

  return (
    <div
      className={cn(
        "pointer-events-none fixed right-[--padding] top-1/2 z-20 -translate-y-1/2 max-md:bottom-[--padding] max-md:top-auto max-md:translate-y-0",
        className
      )}
      style={{ "--l": visibleWaypoints.length } as React.CSSProperties}
    >
      <div
        className={cn(
          "absolute -inset-14 -right-full backdrop-blur-lg transition-all [-webkit-backdrop-filter:blur(16px)] max-md:-bottom-full lg:backdrop-blur-sm",
          isHidden && "!backdrop-blur-0 ![-webkit-backdrop-filter:blur(0)]",
          scrollDir > 0 &&
            "max-lg:backdrop-blur-0 max-lg:[-webkit-backdrop-filter:blur(0)]"
        )}
        style={{
          maskImage:
            "radial-gradient(ellipse at center, rgba(0, 0, 0, 1) 20%, rgba(0, 0, 0, 0.8) 30%, rgba(0, 0, 0, 0.3) 60%, rgba(0, 0, 0, 0) 75%)",
        }}
      />

      <div
        className={cn(
          "z-10 flex flex-col items-end transition-opacity",
          isHidden && "opacity-0",
          scrollDir > 0
            ? "max-sm:opacity-0 max-sm:delay-[calc(var(--l)*0.1s)]"
            : "max-sm:delay-0"
        )}
      >
        {visibleWaypoints.map(([href, wp], idx, arr) => (
          <Fragment key={href}>
            <Link
              href={href}
              className="group/waypoint flex gap-4 brightness-100 transition-[filter] ease-out hover:brightness-105 active:brightness-95"
              onClick={(e) => {
                e.preventDefault();
                setActiveId(href);
                lenis?.scrollTo(href);
                triggerWaypointRefresh();
              }}
            >
              <div
                className={cn(
                  "pointer-events-auto relative transition-all after:absolute after:right-0 after:top-1/2 after:h-2 after:w-1/2 after:origin-right after:-translate-y-1/2 after:rounded-full after:bg-bg-2/0 after:transition-all",
                  scrollDir > 0 &&
                    "max-xl:group-[:not(:hover)]/waypoint:!translate-x-1 max-xl:group-[:not(:hover)]/waypoint:opacity-0 max-xl:group-[:not(:hover)]/waypoint:!delay-[calc(var(--i)*0.1s)] max-xl:group-[:not(:hover)]/waypoint:after:w-0 max-xl:group-[:not(:hover)]/waypoint:after:!delay-[calc(var(--i)*0.1s)] max-sm:group-[:not(:hover)]/waypoint:pointer-events-none",
                  href === activeId
                    ? "text-bg-1 drop-shadow-lg"
                    : "text-bg-1 delay-100 after:bg-bg-2/0 after:delay-0 max-sm:text-bg-1/50 sm:group-[:not(:hover)]/waypoint:-translate-x-1 sm:group-[:not(:hover)]/waypoint:text-bg-1/0 sm:group-[:not(:hover)]/waypoint:delay-0 sm:group-[:not(:hover)]/waypoint:after:translate-x-1 sm:group-[:not(:hover)]/waypoint:after:bg-bg-2/50 sm:group-[:not(:hover)]/waypoint:after:backdrop-blur-sm sm:group-[:not(:hover)]/waypoint:after:delay-100"
                )}
                style={{ "--i": idx } as React.CSSProperties}
              >
                {wp.title}
              </div>

              <div className="pointer-events-auto flex flex-col items-center">
                <div className={cn("flex-grow", idx > 0 && "w-[1px] bg-bg-2")} />
                <div
                  className={cn(
                    "h-2 w-2 transition-colors",
                    href === activeId ? "bg-accent-1" : "bg-bg-2"
                  )}
                />
                <div
                  className={cn(
                    "flex-grow",
                    idx < arr.length - 1 && "w-[1px] bg-bg-2"
                  )}
                />
              </div>
            </Link>

            {idx < arr.length - 1 && (
              <div className="pointer-events-auto mr-1 h-14 w-[1.5px] translate-x-1/2 bg-bg-2 max-md:h-7" />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
