"use client";

import React from "react";
import Image from "next/image";
import { An } from "../An";
import { IntroTitleSvg } from "./IntroTitleSvg";
import { useStoryWaypoint } from "./StoryWaypointIndicator";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

export function IntroSection({ className }: { className?: string }) {
  const { ref } = useStoryWaypoint("A Dusty Journey");

  return (
    <An.Group name="intro">
      <section
        className={cn("relative h-lv-[240vh]", className)}
        id="intro"
        ref={ref}
      >
        <An.div
          name="mountains"
          className="fixed left-0 top-0 h-lvh w-full"
          controlOpacity
        >
          <div className="absolute left-1/2 top-[20%] z-10 w-[clamp(260px,58%,740px)] -translate-x-1/2">
            <IntroTitleSvg />
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
            <Image
              src={ASSETS.mountains}
              alt=""
              priority
              className="aspect-[--aspect] min-h-full min-w-full max-w-none h-lv-[max(100vh,calc(100vw/var(--aspect)))] w-lv-[max(100vw,calc(100vh*var(--aspect)))]"
              style={
                {
                  "--aspect": `${ASSETS.mountains.width / ASSETS.mountains.height}`,
                } as React.CSSProperties
              }
            />

            <An
              name="truck, smoke ploom, left"
              as={Image}
              src={ASSETS.truckSmokePlumeLeft}
              alt=""
              className="absolute bottom-[12%] left-[43%] w-[clamp(100px,30%,300px)] -translate-x-full"
              controlOpacity
            />

            <An
              name="truck, smoke ploom, right"
              as={Image}
              src={ASSETS.truckSmokePlumeLeft}
              alt=""
              className="absolute bottom-[12%] left-[57%] w-[clamp(100px,30%,300px)] -scale-x-100"
              controlOpacity
            />

            <An
              as={Image}
              name="truck, rear"
              src={ASSETS.truckRear}
              alt=""
              priority
              className="absolute bottom-[12%] left-1/2 w-[16%] -translate-x-1/2"
            />

            <An
              as={Image}
              name="pig, worried"
              src={ASSETS.chickenHeroCutout}
              alt=""
              className="absolute bottom-[21.4%] left-[51.5%] w-[7.2%] -translate-x-1/2 rotate-[-3deg]"
            />

            <An
              as={Image}
              name="dog, curious"
              src={ASSETS.dogCurious}
              alt=""
              className="absolute bottom-[21.5%] left-[47.5%] w-[10%] -translate-x-1/2 rotate-[-5deg] -scale-x-[0.9] scale-y-[0.9]"
            />

            <An
              as={Image}
              name="dog, tail"
              src={ASSETS.dogTail}
              alt=""
              className="absolute bottom-[28.5%] left-[47.5%] w-[3%] -translate-x-1/2 rotate-[0deg]"
            />

            <An
              name="truck, front"
              as={Image}
              src={ASSETS.truckRear}
              alt=""
              priority
              className="absolute bottom-[12%] left-1/2 w-[16%] -translate-x-1/2"
              controlClip
            />

            <An
              name="text, vroom"
              as={Image}
              src={ASSETS.textVroomSvg}
              alt=""
              className="absolute bottom-[40%] left-[40%] w-[clamp(100px,30%,300px)] -translate-x-full max-md:left-1/2 max-md:w-[clamp(20px,5%,100px)] max-md:-translate-x-1/2"
              controlOpacity
            />
          </div>
        </An.div>
      </section>
    </An.Group>
  );
}
