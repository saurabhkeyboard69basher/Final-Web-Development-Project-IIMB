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

function DogCatchCard({
  className,
  name = "dog catch card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <An.div
        name="^"
        className={cn("relative aspect-[2.40478652404]", className)}
        controlOpacity
      >
        <TiltSurface className="h-full w-full">
          <div className="absolute inset-0">
            <SpikeyOutline seed={3477592884} className="h-full w-full" />
          </div>

          <An.div name="-1" className="h-full w-full" controlClip>
            <An.Group name="-1">
              <An
                as={Image}
                name="house, porch"
                src={ASSETS.housePorch}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <An
                as={Image}
                name="dog, catch"
                src={ASSETS.dogCatch}
                alt=""
                className="absolute left-[12%] top-[10%] w-[40%]"
              />
            </An.Group>
          </An.div>

          <An.div name="0" className="absolute inset-0">
            <An.Group name="0">
              <SpeechBubble className="absolute left-[85.3%] top-[50%] w-[28%] min-w-[100px] -translate-y-1/2">
                Danny, catch!
              </SpeechBubble>
            </An.Group>
          </An.div>
        </TiltSurface>
      </An.div>
    </An.Group>
  );
}

function DogPettedCard({
  className,
  name = "dog petted card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <An.div
        name="^"
        className={cn("relative aspect-[2.40478652404]", className)}
        controlOpacity
      >
        <TiltSurface className="h-full w-full">
          <div className="absolute inset-0">
            <SpikeyOutline seed={1074299263} className="h-full w-full" />
          </div>

          <An.div name="-1" className="h-full w-full" controlClip>
            <An.Group name="-1">
              <An
                as={Image}
                name="house, bedroom"
                src={ASSETS.houseBedroom}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <An
                as={Image}
                name="dog, petted"
                src={ASSETS.dogPetted}
                alt=""
                className="absolute left-[30%] top-[20%] w-[40%]"
              />
            </An.Group>
          </An.div>

          <An.div name="0" className="absolute inset-0" controlClip>
            <An.Group name="0">
              <An
                as={Image}
                name="hand, right"
                src={ASSETS.handRight}
                alt=""
                className="absolute right-0 top-[-3%] w-[60%]"
              />
              <SpeechBubble className="absolute left-[-19%] top-[50%] w-[38%] min-w-[150px] -translate-y-1/2">
                Danny, goooodddd boy!
              </SpeechBubble>
            </An.Group>
          </An.div>
        </TiltSurface>
      </An.div>
    </An.Group>
  );
}

function DogBathCard({
  className,
  name = "dog bath card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <An.div
        name="^"
        className={cn("relative aspect-[2.40478652404]", className)}
        controlOpacity
      >
        <TiltSurface className="h-full w-full">
          <div className="absolute inset-0">
            <SpikeyOutline seed={2386024467} className="h-full w-full" />
          </div>

          <An.div name="-1" className="h-full w-full" controlClip>
            <An.Group name="-1">
              <An
                as={Image}
                name="house, bathroom"
                src={ASSETS.houseBathroom}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <An
                as={Image}
                name="dog, bath"
                src={ASSETS.dogBath}
                alt=""
                className="absolute left-[0%] top-[3%] w-[50%]"
              />
            </An.Group>
          </An.div>

          <An.div name="0" className="absolute inset-0">
            <An.Group name="0">
              <SpeechBubble className="absolute left-[85.3%] top-[50%] w-[28%] min-w-[150px] -translate-y-1/2">
                Danny! It&apos;s shower time!
              </SpeechBubble>
            </An.Group>
          </An.div>
        </TiltSurface>
      </An.div>
    </An.Group>
  );
}

export function HouseholdSection({ className }: { className?: string }) {
  const { ref } = useStoryWaypoint("Two Worlds Collide");

  return (
    <An.Group name="household">
      <section
        className={cn("relative h-lv-[350vh]", className)}
        id="household"
        ref={ref}
      >
        <div className="absolute left-0 top-0 h-full w-full">
          <Paper topTear bottomTear />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <DogCatchCard className="mr-[13.33%] w-[66.67%]" />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <DogPettedCard className="ml-[13.33%] w-[66.67%]" />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <DogBathCard className="mr-[13.33%] w-[66.67%]" />
        </div>
      </section>
    </An.Group>
  );
}
