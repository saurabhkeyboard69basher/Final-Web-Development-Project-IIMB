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

function FloorboardsCard({
  className,
  name = "floorboards card",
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
            <SpikeyOutline seed={3263362024} className="h-full w-full" />
          </div>

          <An.div
            name="-1"
            className="h-full w-full bg-gradient-to-r from-[#fa7b0b] via-[#ed8514] to-[#f8790e]"
            controlClip
          >
            <An.Group name="-1">
              <An
                as={Image}
                name="truck, bed"
                src={ASSETS.chickenFloorboards}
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

function FarmDawnScene({
  className,
  truckOnly = false,
}: {
  className?: string;
  truckOnly?: boolean;
}) {
  return (
    <An.Group name="0">
      <An.div
        name="wrapper"
        className={cn(
          "absolute left-1/2 top-1/2 aspect-[--aspect] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 h-lv-[max(100vh,calc(100vw/var(--aspect)))] w-lv-[max(100vw,calc(100vh*var(--aspect)))]",
          className
        )}
        style={
          {
            "--aspect": `${ASSETS.farmDawn.width / ASSETS.farmDawn.height}`,
          } as React.CSSProperties
        }
      >
        <An
          as={Image}
          name="farm, dawn"
          src={ASSETS.farmDawn}
          alt=""
          className={cn("", truckOnly && "invisible")}
        />
        <An.div
          name="truck, side, right"
          className="absolute bottom-[12%] left-[50%] w-[63.65%] max-w-none -translate-x-1/2"
          controlPositionRelative
        >
          <An
            as={Image}
            name="dog, play"
            src={ASSETS.dogPlay}
            alt=""
            className="absolute left-[9.49%] top-[16.52%] w-[19.67%]"
          />
          <An
            as={Image}
            name="pig, happy"
            src={ASSETS.chickenWorried}
            alt=""
            className="absolute left-[26%] top-[27%] w-[15%] -scale-x-100"
          />
          <Image
            src={ASSETS.truckSideRight}
            alt=""
            className="relative w-full"
          />
        </An.div>
      </An.div>
    </An.Group>
  );
}

function ArrivalCard({
  className,
  name = "arrival card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <div className={cn("relative aspect-[3.00980678302]", className)}>
        <TiltSurface className="h-full w-full">
          <div className="absolute inset-0">
            <SpikeyOutline seed={808244026} className="h-full w-full" />
          </div>

          <An.div name="-1" className="h-full w-full" controlClip>
            <An.Group name="-1">
              <An
                as={Image}
                name="panel, desert"
                src={ASSETS.panelDesert}
                alt=""
                className="absolute left-0 top-0 w-[33.38%]"
              />
              <An
                as={Image}
                name="panel, grasslands"
                src={ASSETS.panelGrasslands}
                alt=""
                className="absolute left-[34.74%] top-[3.98%] w-[33.38%]"
              />
            </An.Group>
          </An.div>

          <An.div
            name="0"
            className="absolute bottom-[-82%] left-[47.09%] top-[-51.9%] w-[138.9%]"
            controlClip
            controlClipFill
          >
            <FarmDawnScene />
          </An.div>

          <An.div
            name="1"
            className="absolute bottom-[-82%] left-[47.09%] top-[-51.9%] w-[138.9%]"
            controlCenterFill
          >
            <FarmDawnScene truckOnly />
          </An.div>
        </TiltSurface>
      </div>
    </An.Group>
  );
}

function FarmerCard({
  className,
  name = "farmer card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <An.div
        name="^"
        className={cn("relative h-lvh w-full", className)}
        controlClip
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[60%] scale-150">
          <An
            as={Image}
            name="farm, farmer"
            src={ASSETS.farmFarmer}
            alt=""
            priority
            className="aspect-[--aspect] min-h-full min-w-full max-w-none h-lv-[max(100vh,calc(100vw/var(--aspect)))] w-lv-[max(100vw,calc(100vh*var(--aspect)))]"
            style={
              {
                "--aspect": `${ASSETS.farmFarmer.width / ASSETS.farmFarmer.height}`,
              } as React.CSSProperties
            }
          />
          <An
            as={Image}
            name="pig + dog, backlit"
            src={ASSETS.pigDogBacklit}
            alt=""
            className="absolute bottom-[10%] left-[48%] w-[28.25%] -translate-x-1/2"
          />
        </div>
      </An.div>
    </An.Group>
  );
}

export function JourneySection({ className }: { className?: string }) {
  const { ref } = useStoryWaypoint("An Unexpected Bond");

  return (
    <An.Group name="journey">
      <section
        className={cn("relative h-lv-[550vh]", className)}
        id="journey"
        ref={ref}
      >
        <div className="absolute left-0 top-0 h-full w-full">
          <Paper />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <FloorboardsCard className="w-[80%]" />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <ArrivalCard className="w-[80%]" />
        </div>

        <div className="sticky top-0 flex h-lvh items-center justify-center overflow-hidden">
          <FarmerCard />
        </div>
      </section>
    </An.Group>
  );
}
