"use client";

import React from "react";
import Image from "next/image";
import { An } from "../An";
import { SpikeyOutline } from "../SpikeyOutline";
import { TiltSurface } from "../TiltSurface";
import { Paper } from "../Paper";
import { useStoryWaypoint } from "./StoryWaypointIndicator";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

function TimeFlowCard({
  className,
  name = "time flow card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <An.div
        name="^"
        className={cn("relative aspect-[2.46936289653]", className)}
        controlOpacity
      >
        <TiltSurface className="h-full w-full">
          <div className="absolute inset-0">
            <SpikeyOutline seed={2918090017} className="h-full w-full" />
          </div>

          <An.div name="-1" className="h-full w-full">
            <An.Group name="-1">
              <An
                as={Image}
                name="farm, house"
                src={ASSETS.farmHouse}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <An
                as={Image}
                name="exclamation, wuueek"
                src={ASSETS.exclamationWuueekSvg}
                alt=""
                className="absolute left-[19.58%] top-[25%] w-[62.14%]"
                controlOpacity
              />
            </An.Group>
          </An.div>
        </TiltSurface>
      </An.div>
    </An.Group>
  );
}

function PigMealCard({
  className,
  name = "pig meal card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <An.div
        name="^"
        className={cn("relative aspect-[2.88135488521]", className)}
        controlOpacity
      >
        <TiltSurface className="h-full w-full">
          <div className="absolute inset-0">
            <SpikeyOutline seed={3546894537} className="h-full w-full" />
          </div>

          <An.div name="-1" className="h-full w-full">
            <An.Group name="-1">
              <An
                as={Image}
                name="farm, house"
                src={ASSETS.houseDinner}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
            </An.Group>
          </An.div>
        </TiltSurface>
      </An.div>
    </An.Group>
  );
}

export function MealSection({ className }: { className?: string }) {
  const { ref } = useStoryWaypoint(null);

  return (
    <An.Group name="meal">
      <section className={cn("relative h-lv-[350vh]", className)}>
        <div className="absolute left-0 top-0 h-full w-full">
          <Paper topTear bottomTear variant="dark" />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <TimeFlowCard className="w-[80%]" />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <PigMealCard className="w-[80%]" />
          <div ref={ref} id="end" className="absolute bottom-lvh left-0" />
        </div>
      </section>
    </An.Group>
  );
}
