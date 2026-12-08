"use client";

import React, { Fragment } from "react";
import { types } from "@theatre/core";
import { An, useAnValues } from "../An";
import { cn, Store } from "@/lib/utils";
import { useStoreState, useStoreValue } from "@/lib/hooks";

const subtitleContentSchema = {
  text: types.string("Subtitle", { label: "Text" }),
  color: types.rgba({ r: 1, g: 1, b: 1, a: 1 }, { label: "Color" }),
};

const subtitleVisibleStore = new Store<boolean>(true);
const subtitleBlurStore = new Store<number>(1);

export function useSubtitleVisible() {
  return useStoreState(subtitleVisibleStore);
}

function SubtitleContent({
  className,
  name,
}: {
  className?: string;
  name: string;
}) {
  const { text = "", color = { r: 1, g: 1, b: 1, a: 1 } } = useAnValues(
    name,
    subtitleContentSchema
  );

  return (
    <div
      className={cn("pointer-events-auto text-balance", className)}
      style={{
        color: `rgba(${255 * color.r}, ${255 * color.g}, ${255 * color.b}, ${color.a})`,
      }}
    >
      {text.split("\\").map((line: string, i: number) => (
        <Fragment key={i}>
          {i === 0 ? (
            line
          ) : (
            <>
              <br />
              {line}
            </>
          )}
        </Fragment>
      ))}
    </div>
  );
}

export function Subtitle({
  className,
  name = "subtitle",
}: {
  className?: string;
  name?: string;
}) {
  const [visible] = useSubtitleVisible();
  const blurAmount = useStoreValue(subtitleBlurStore);

  return (
    <div
      className={cn(
        "pointer-events-none relative left-1/2 z-30 w-max max-w-[min(768px,calc(100%-var(--padding)*2))] -translate-x-1/2 text-center text-md transition-opacity duration-300 top-lv-[clamp(15vh,calc(20vh-10vw),20vh)]",
        className
      )}
    >
      <An.div
        name={`${name} / blur`}
        className={cn(
          "absolute -inset-[--inset] transition-[backdrop-blur,-webkit-backdrop-filter] duration-300",
          visible
            ? "backdrop-blur-[--blur] [-webkit-backdrop-filter:var(--blur)]"
            : "backdrop-blur-none [-webkit-backdrop-filter:blur(0)]"
        )}
        style={
          {
            "--blur": `${16 * blurAmount}px`,
            "--inset": `${3.5 * blurAmount}rem`,
            maskImage:
              "radial-gradient(ellipse at center, rgba(0, 0, 0, 1) 40%, rgba(0, 0, 0, 0.8) 50%, rgba(0, 0, 0, 0.3) 60%, rgba(0, 0, 0, 0) 75%)",
          } as React.CSSProperties
        }
        controlPosition={false}
        controlRotation={false}
        controlScale={false}
        controlOpacity
      />
      <An.div name={`${name} / ^`} className="relative" controlOpacity>
        <SubtitleContent
          name={`${name} / content`}
          className={cn(
            "transition-opacity duration-300",
            visible ? "opacity-100" : "pointer-events-none opacity-0"
          )}
        />
      </An.div>
    </div>
  );
}
