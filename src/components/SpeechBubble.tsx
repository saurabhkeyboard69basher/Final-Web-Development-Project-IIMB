"use client";

import React from "react";
import { An } from "./An";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

export function SpeechBubble({
  className,
  children,
  name = "speech bubble",
}: {
  className?: string;
  children: React.ReactNode;
  name?: string;
}) {
  return (
    <An.div name={name} className={cn("", className)} controlOpacity>
      <img
        src={ASSETS.speechBubbleSvg.src}
        width={ASSETS.speechBubbleSvg.width}
        height={ASSETS.speechBubbleSvg.height}
        alt=""
        className="w-full"
      />
      <div className="absolute inset-0 flex items-center justify-center p-[--padding] text-center text-[clamp(1.5rem,3vw,3rem)]">
        {children}
      </div>
    </An.div>
  );
}
