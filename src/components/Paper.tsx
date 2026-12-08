import React from "react";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

export interface PaperProps {
  className?: string;
  variant?: "light" | "dark" | "invisible";
  topTear?: boolean;
  topTearInset?: boolean;
  topTearOutset?: boolean;
  main?: boolean;
  bottomTear?: boolean;
  bottomTearInset?: boolean;
  bottomTearOutset?: boolean;
}

export function Paper({
  className,
  variant = "light",
  topTear = true,
  topTearInset = topTear,
  topTearOutset = false,
  main = true,
  bottomTear = false,
  bottomTearInset = bottomTear,
  bottomTearOutset = false,
}: PaperProps) {
  const mainAsset =
    variant === "dark" || variant === "invisible"
      ? ASSETS.paperDarkMain
      : ASSETS.paperLightMain;
  const tearAsset =
    variant === "dark" || variant === "invisible"
      ? ASSETS.paperDarkTearTop
      : ASSETS.paperLightTearTop;

  return (
    <div
      className={cn(
        "mb-[calc(var(--bottom-tear-inset)+var(--bottom-tear-outset))] mt-[calc(var(--top-tear-inset)+var(--top-tear-outset))] h-[--height] w-full overflow-hidden",
        (variant === "light" || variant === "dark") && "sticky top-[--top]",
        variant === "invisible" && "invisible relative",
        className
      )}
      style={
        {
          "--paper-aspect": `${mainAsset.width / mainAsset.height}`,
          "--paper-height":
            "calc(max(100 * var(--lvh), 100 * var(--lvw) / var(--paper-aspect)))",
          "--paper-width":
            "calc(max(100 * var(--lvw), 100 * var(--lvh) * var(--paper-aspect)))",
          "--tear-aspect": `${tearAsset.width / tearAsset.height}`,
          "--tear-height": "calc(var(--paper-width) / var(--tear-aspect))",
          "--top": "calc(-1 * var(--top-tear-height))",
          "--top-tear-height": topTear ? "var(--tear-height)" : "0px",
          "--top-tear-inset": topTearInset
            ? "calc(-1 * var(--tear-height))"
            : "0px",
          "--top-tear-outset": topTearOutset ? "var(--tear-height)" : "0px",
          "--main-height": main ? "100 * var(--lvh)" : "0px",
          "--bottom-tear-height": bottomTear ? "var(--tear-height)" : "0px",
          "--bottom-tear-inset": bottomTearInset
            ? "calc(-1 * var(--tear-height))"
            : "0px",
          "--bottom-tear-outset": bottomTearOutset
            ? "var(--tear-height)"
            : "0px",
          "--height":
            "calc(var(--main-height) + var(--top-tear-height) + var(--bottom-tear-height))",
        } as React.CSSProperties
      }
    >
      <div className="absolute left-1/2 top-0 -translate-x-1/2">
        {topTear && (
          <img
            src={tearAsset.src}
            width={tearAsset.width}
            height={tearAsset.height}
            alt=""
            className="h-[--top-tear-height] w-[--paper-width] max-w-none"
          />
        )}
        {main && (
          <div className="h-lvh w-max overflow-hidden">
            <img
              src={mainAsset.src}
              width={mainAsset.width}
              height={mainAsset.height}
              alt=""
              className="aspect-[--aspect] h-[--paper-height] min-h-full w-[--paper-width] min-w-full max-w-none"
            />
          </div>
        )}
        {bottomTear && main && (
          <div className="absolute left-0 -mt-[1px] w-full">
            <img
              src={mainAsset.src}
              width={mainAsset.width}
              height={mainAsset.height}
              alt=""
              className="absolute bottom-0 w-full -rotate-180 [mask-image:linear-gradient(to_top,#0000_90%,#000)]"
            />
          </div>
        )}
        {bottomTear && (
          <img
            src={tearAsset.src}
            width={tearAsset.width}
            height={tearAsset.height}
            alt=""
            className="-mt-[1px] h-[--bottom-tear-height] w-[--paper-width] max-w-none -rotate-180"
          />
        )}
      </div>
    </div>
  );
}
