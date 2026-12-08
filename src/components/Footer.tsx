"use client";

import React, { useEffect, useRef, useState } from "react";
import { An } from "./An";
import { Paper } from "./Paper";
import { TiltSurface } from "./TiltSurface";
import { CtaCards } from "./CtaCards";
import { NavLinks } from "./NavLinks";
import { ASSETS } from "@/lib/assets";
import { cn, lerp, unlerp } from "@/lib/utils";

function LiveCounter({
  increment,
  interval = 1000 / 60,
  initial = 0,
  fractionDigits = 2,
}: {
  increment: number;
  interval?: number;
  initial?: number;
  fractionDigits?: number;
}) {
  const valRef = useRef(initial);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let rafId: number;
    let lastTime: number | undefined;
    let acc = 0;

    rafId = requestAnimationFrame(function tick(now) {
      rafId = requestAnimationFrame(tick);
      if (lastTime === undefined) {
        lastTime = now;
        return;
      }
      const dt = now - lastTime;
      lastTime = now;
      acc += dt;
      while (acc >= interval) {
        valRef.current += increment;
        if (spanRef.current) {
          spanRef.current.textContent = (
            fractionDigits === 0
              ? Math.trunc(valRef.current)
              : Number(valRef.current.toFixed(fractionDigits))
          ).toLocaleString();
        }
        acc -= interval;
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [fractionDigits, increment, interval]);

  return <span ref={spanRef}>0</span>;
}

function ElapsedTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let start: number | undefined;
    let prev: number | undefined;
    let acc = 0;

    let rafId = requestAnimationFrame(function tick(now) {
      rafId = requestAnimationFrame(tick);
      if (prev === undefined || start === undefined) {
        start = now;
        prev = now;
        return;
      }
      const dt = now - prev;
      prev = now;
      acc += dt;
      if (acc >= 1000) {
        setSeconds(Math.floor((now - start) / 1000));
        acc -= 1000;
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      {String(Math.floor(seconds / 60)).padStart(2, "0")}:
      {String(seconds % 60).padStart(2, "0")}
    </>
  );
}

// Annual animal slaughter estimates for India (Fish, Chickens, Goats, Sheep, Ducks, Pigs)
const ANIMAL_STATS = [
  { countPerYear: 2800000000, asset: ASSETS.sketchFish, noise: 914233882 },
  { countPerYear: 4200000000, asset: ASSETS.sketchChicken, noise: 2820896386 },
  { countPerYear: 115000000, asset: ASSETS.sketchGoat, noise: 4246906880 },
  { countPerYear: 52000000, asset: ASSETS.sketchSheep, noise: 4103711412 },
  { countPerYear: 28000000, asset: ASSETS.sketchDuck, noise: 2401598354 },
  { countPerYear: 11000000, asset: ASSETS.sketchPig, noise: 3050958822 },
];

const GROUP_CLASSES = [
  "a hover:rotate-[--rotate] hover:duration-300 [&:hover~.a]:rotate-[calc(var(--rotate)/2)] [.a:has(~&:hover)]:rotate-[calc(var(--rotate)/2)]",
  "b hover:rotate-[--rotate] hover:duration-300 [&:hover~.b]:rotate-[calc(var(--rotate)/2)] [.b:has(~&:hover)]:rotate-[calc(var(--rotate)/2)]",
  "c hover:rotate-[--rotate] hover:duration-300 [&:hover~.c]:rotate-[calc(var(--rotate)/2)] [.c:has(~&:hover)]:rotate-[calc(var(--rotate)/2)]",
  "d hover:rotate-[--rotate] hover:duration-300 [&:hover~.d]:rotate-[calc(var(--rotate)/2)] [.d:has(~&:hover)]:rotate-[calc(var(--rotate)/2)]",
  "e hover:rotate-[--rotate] hover:duration-300 [&:hover~.e]:rotate-[calc(var(--rotate)/2)] [.e:has(~&:hover)]:rotate-[calc(var(--rotate)/2)]",
  "f hover:rotate-[--rotate] hover:duration-300 [&:hover~.f]:rotate-[calc(var(--rotate)/2)] [.f:has(~&:hover)]:rotate-[calc(var(--rotate)/2)]",
];

export function Footer({ className }: { className?: string }) {
  return (
    <An.Group name="footer">
      <footer className="contents">
        <div
          className="absolute right-0 z-20 aspect-[--aspect] w-[30%] min-w-[200px] -translate-y-[0%] overflow-hidden"
          style={
            {
              "--aspect": `${ASSETS.dogChickenPolaroid.width / ASSETS.dogChickenPolaroid.height}`,
            } as React.CSSProperties
          }
        >
          <img
            src={ASSETS.dogChickenPolaroid.src}
            width={ASSETS.dogChickenPolaroid.width}
            height={ASSETS.dogChickenPolaroid.height}
            alt=""
            className="absolute right-[-6%] top-0 h-full w-full"
          />
        </div>

        <div className={cn("relative overflow-clip mt-lv-[-100vh]", className)}>
          <div className="absolute inset-0">
            <div className="sticky top-0 h-lvh w-full overflow-hidden">
              <TiltSurface className="h-full w-full">
                <img
                  src={ASSETS.tableSurface.src}
                  width={ASSETS.tableSurface.width}
                  height={ASSETS.tableSurface.height}
                  alt=""
                  className="h-full w-full scale-110 object-cover"
                />
              </TiltSurface>
            </div>
          </div>

          <div className="relative">
            <Paper variant="invisible" topTear topTearInset={false} main={false} />

            <div className="flex min-h-lvh flex-col items-center justify-center gap-[--padding] overflow-hidden p-[--padding] mt-lv-[100vh]">
              <div className="relative mx-auto mt-[10%] max-w-screen-md text-center text-md text-bg-1">
                <div
                  className="absolute -inset-14 backdrop-blur-lg [-webkit-backdrop-filter:blur(16px)]"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse at center, rgba(0, 0, 0, 1) 40%, rgba(0, 0, 0, 0.8) 50%, rgba(0, 0, 0, 0.3) 60%, rgba(0, 0, 0, 0) 75%)",
                  }}
                />
                <div className="relative flex flex-col items-center justify-center gap-2">
                  <div className="max-w-[450px]">
                    Danny and Pepper are no different. Yet every year billions
                    of land and aquatic animals in India face the same fate as
                    Pepper.
                  </div>
                  <div className="text-xl">
                    See the animals killed since you opened the page—
                    <ElapsedTimer />.
                  </div>
                </div>
              </div>

              <div className="animals relative grid w-full max-w-[calc(var(--padding)*4+220px*5)] place-items-center gap-[--padding] grid-cols-auto-fit-[220px] max-xl:grid-cols-auto-fit-[150px] max-md:grid-cols-auto-fit-[120px]">
                {ANIMAL_STATS.map((item, idx) => {
                  const t = unlerp(item.noise, 0, 4294967296);
                  const groupIdx = Math.floor(lerp(t, 0, 6));
                  const sign = item.noise % 2 === 0 ? 1 : -1;
                  const rotDeg = lerp(t, 20 * sign, 20 * -sign);

                  return (
                    <div
                      key={idx}
                      className={cn(
                        "relative flex aspect-[1.075] w-full flex-col items-center gap-[--gap] p-[--gap] transition-transform duration-500 ease-in-out max-h-lv-[50vw]",
                        GROUP_CLASSES[groupIdx] ?? GROUP_CLASSES[0]
                      )}
                      style={
                        {
                          "--aspect": `${ASSETS.paperSquarePlate.width / ASSETS.paperSquarePlate.height}`,
                          "--rotate": `${rotDeg}deg`,
                        } as React.CSSProperties
                      }
                    >
                      <img
                        src={ASSETS.paperSquarePlate.src}
                        width={ASSETS.paperSquarePlate.width}
                        height={ASSETS.paperSquarePlate.height}
                        alt=""
                        className="absolute left-[-3%] top-[-3%] w-[110%] max-w-none drop-shadow-[1px_6px_6px_rgba(0_0_0_/_0.5)]"
                      />
                      <div className="relative text-center text-md">
                        <LiveCounter
                          initial={0}
                          increment={item.countPerYear / 31536000 / 20}
                          interval={50}
                          fractionDigits={0}
                        />
                      </div>
                      <img
                        src={item.asset.src}
                        width={item.asset.width}
                        height={item.asset.height}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="relative h-0 flex-shrink flex-grow object-contain mix-blend-multiply"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="absolute bottom-0 left-[-5%] w-[17%] translate-y-1/2 max-lg:hidden">
                <img
                  src={ASSETS.tableClockFace.src}
                  width={ASSETS.tableClockFace.width}
                  height={ASSETS.tableClockFace.height}
                  alt=""
                />
                <img
                  src={ASSETS.tableClockHandThin.src}
                  width={ASSETS.tableClockHandThin.width}
                  height={ASSETS.tableClockHandThin.height}
                  alt=""
                  className="absolute left-1/2 top-1/2 w-[15%] animate-spin-second [transform-origin:top_left]"
                />
                <div className="absolute left-1/2 top-1/2 w-[30%] -translate-x-full -translate-y-full [transform-origin:bottom_right]">
                  <img
                    src={ASSETS.tableClockHandThick.src}
                    width={ASSETS.tableClockHandThick.width}
                    height={ASSETS.tableClockHandThick.height}
                    alt=""
                    className="animate-spin-minute [transform-origin:bottom_right]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-evenly gap-[--padding] p-[--padding]">
              <div className="relative flex flex-col items-center justify-center gap-[--gap] text-center text-bg-1">
                <div className="font-display uppercase text-lv-[clamp(2rem,3vw,4rem)]">
                  Be their hero
                </div>
              </div>

              <CtaCards className="my-[--padding] w-full" />

              <NavLinks className="relative mt-10 items-center justify-center gap-[clamp(1rem,4vw,2.5rem)] text-bg-1" />
            </div>
          </div>
        </div>
      </footer>
    </An.Group>
  );
}
