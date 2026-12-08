"use client";

import React from "react";
import Image from "next/image";
import { An } from "../An";
import { SpikeyOutline } from "../SpikeyOutline";
import { TiltSurface } from "../TiltSurface";
import { Paper } from "../Paper";
import { SpeechBubble } from "../SpeechBubble";
import { useStoryWaypoint } from "./StoryWaypointIndicator";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

function TakePigCard({
  className,
  name = "take pig card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <An.div
        name="^"
        className={cn("relative aspect-[3.00970017637]", className)}
        controlOpacity
      >
        <TiltSurface className="h-full w-full">
          <div className="absolute inset-0">
            <SpikeyOutline seed={2450377077} className="h-full w-full" />
          </div>

          <An.div name="-1" className="h-full w-full" controlClip>
            <An.Group name="-1">
              <An
                as={Image}
                name="farm, foggy"
                src={ASSETS.chickenTake}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[50%_38%]"
              />
            </An.Group>
          </An.div>
        </TiltSurface>
      </An.div>
    </An.Group>
  );
}

function DogCopiumCard({
  className,
  name = "dog copium card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <An.div
        name="^"
        className={cn("relative aspect-[3.11828412256]", className)}
        controlOpacity
      >
        <TiltSurface className="h-full w-full">
          <div className="absolute inset-0">
            <SpikeyOutline seed={899115040} className="h-full w-full" />
          </div>

          <An.div name="-1" className="h-full w-full" controlClip>
            <An.Group name="-1">
              <An
                as={Image}
                name="farm, road"
                src={ASSETS.chickenRoad}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
            </An.Group>
          </An.div>

          <An.div name="1" className="absolute inset-0">
            <An.Group name="1">
              <SpeechBubble className="absolute left-[35%] top-[65%] w-[29%] min-w-[120px]">
                At least she&apos;s not alone
              </SpeechBubble>
            </An.Group>
          </An.div>
        </TiltSurface>
      </An.div>
    </An.Group>
  );
}

function ZoomOutCard({
  className,
  name = "zoom out card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <div className={cn("relative aspect-[3.00970017637]", className)}>
        <TiltSurface className="h-full w-full">
          <div className="absolute inset-0">
            <SpikeyOutline seed={3908276447} className="h-full w-full" />
          </div>

          <An.div
            name="0"
            className="absolute inset-0"
            controlClip
            controlScaleFill
          >
            <An.Group name="0">
              <An
                as={Image}
                name="industrial pig farm, inside"
                src={ASSETS.chickenFarmInside}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
            </An.Group>
          </An.div>
        </TiltSurface>
      </div>

      <An.div name="1" className="pointer-events-none absolute inset-0">
        <An.Group name="1">
          <An
            as={Image}
            name="industrial pig farm, outside"
            src={ASSETS.industrialPigFarmOutside}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-0"
            controlOpacity
          />
          <An
            as={Image}
            name="industrial pig farm, aerial"
            src={ASSETS.industrialPigFarmAerial}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-0"
            controlOpacity
          />
        </An.Group>
      </An.div>
    </An.Group>
  );
}

export function SeparationSection({ className }: { className?: string }) {
  const { ref } = useStoryWaypoint("A Fork in the Road");

  return (
    <An.Group name="separation">
      <section
        className={cn("relative h-lv-[750vh]", className)}
        id="separation"
        ref={ref}
      >
        <div className="absolute left-0 top-0 h-full w-full">
          <Paper />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <TakePigCard className="w-[80%]" />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden mb-lv-[50vh]">
          <DogCopiumCard className="w-[80%]" />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <ZoomOutCard className="w-[80%]" />
        </div>
      </section>
    </An.Group>
  );
}
