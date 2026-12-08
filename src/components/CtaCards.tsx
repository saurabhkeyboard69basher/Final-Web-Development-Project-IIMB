"use client";

import React from "react";
import Link from "next/link";
import { An } from "./An";
import { SpikeyOutline } from "./SpikeyOutline";
import { Paper } from "./Paper";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

export function CtaCards({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "accent";
}) {
  return (
    <An.Group name="call to action">
      <div
        className={cn(
          "mx-auto flex max-w-screen-lg items-start justify-center gap-[--padding]",
          className
        )}
      >
        <Link
          href="/contact"
          className="group/cta relative mt-[2%] basis-1/3 rotate-[-2.52deg] brightness-100 drop-shadow-lg transition-all duration-300 ease-out [perspective:69px] hover:-translate-y-8 hover:rotate-[2deg] hover:scale-[1] hover:brightness-110 hover:drop-shadow-[1px_10px_6px_rgba(0_0_0_/0.5)]"
        >
          <div className="flex aspect-[0.81891240909] w-full flex-col justify-between p-[--padding] pb-0 transition-transform duration-300 ease-out [transform-style:preserve-3d] group-hover/cta:[transform:rotateX(2deg)] max-md:p-[--gap]">
            <SpikeyOutline
              className={cn(
                "!absolute inset-0 h-full w-full",
                variant === "default" ? "!text-bg-1" : "!text-accent-1"
              )}
              seed={3120274477}
              frequency={0.01}
              amplitude={20}
            />
            <Paper
              className={cn(
                "!absolute inset-0 h-full w-full",
                variant === "accent" &&
                  "after:absolute after:inset-0 after:bg-accent-1 after:opacity-0 after:transition-opacity group-hover/cta:after:opacity-100"
              )}
              topTear={false}
              bottomTear={false}
            />
            <div
              className={cn(
                "relative top-[10%] text-center font-display text-md uppercase leading-[1] max-md:text-[1.125rem] max-sm:text-[0.9rem]",
                variant === "accent" && "group-hover/cta:text-bg-1"
              )}
            >
              Reach
              <br />
              Out
            </div>
            <img
              src={ASSETS.sketchDanny.src}
              width={ASSETS.sketchDanny.width}
              height={ASSETS.sketchDanny.height}
              alt=""
              className="relative w-full mix-blend-luminosity"
            />
          </div>
        </Link>
      </div>
    </An.Group>
  );
}
