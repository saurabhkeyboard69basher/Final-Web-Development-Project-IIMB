"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ASSETS } from "@/lib/assets";
import { assetUrl, cn } from "@/lib/utils";
import { useScrollDir, useScrollY } from "@/lib/hooks";
import { NavLinks } from "./NavLinks";
import { CtaCards } from "./CtaCards";
import { useLenis } from "./LenisPageRoot";

function BrandTitle({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/80 bg-white p-1.5 shadow-lg md:h-14 md:w-14">
        <img
          src={assetUrl("/huft/huft-logo.png")}
          alt="Heads Up For Tails"
          className="h-full w-full object-contain"
        />
      </span>
      <div className="text-[clamp(2.4rem,_5vw,_3.1rem)] uppercase leading-[0.65] text-white">
        HUFT
        <br />
        World of HUFT
      </div>
    </div>
  );
}

export function NavBar({ className }: { className?: string }) {
  const lenis = useLenis();
  const scrollDir = useScrollDir();
  const scrollY = useScrollY();
  const [showTagline, setShowTagline] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (scrollY > 0) {
      if (scrollDir > 0) setShowTagline(false);
    } else {
      setShowTagline(true);
    }
  }, [scrollY, scrollDir]);

  useEffect(() => {
    if (scrollDir > 0) setMenuOpen(false);
  }, [scrollDir]);

  const overlayFilter =
    "blur(12px) saturate(0) contrast(1.2) brightness(0.7) sepia(100%) hue-rotate(120deg) saturate(1.5)";

  const overlay = useMemo(
    () => (
      <div
        className={cn(
          "fixed inset-0 z-50 cursor-pointer transition-all duration-1000 ease-out",
          menuOpen
            ? "pointer-events-auto [clip-path:inset(0_0_0_0)]"
            : "pointer-events-none invisible [clip-path:inset(0_0_100%_0)] [transition:all_0.5s_cubic-bezier(0.22,_1,_0.36,_1),visibility_0s_0.5s]"
        )}
        onClick={() => setMenuOpen(false)}
      >
        <div
          className="relative flex h-lvh flex-col"
          style={{
            WebkitBackdropFilter: overlayFilter,
            backdropFilter: overlayFilter,
          }}
        >
          <div className="relative flex justify-between p-[--padding-nav]">
            <Link
              href="/"
              className="relative z-10"
              onClick={(e) => {
                if (window.location.pathname === "/") {
                  e.preventDefault();
                  lenis?.scrollTo(0);
                }
              }}
            >
              <BrandTitle />
            </Link>

            <NavLinks className="absolute inset-0 items-center justify-center gap-[--padding-nav] text-bg-1 max-md:hidden" />

            <button
              className="relative flex h-14 w-14 items-center justify-center transition-transform duration-500 ease-in-out-quint hover:rotate-2"
              title="Menu"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src={ASSETS.hamburgerSvg.src}
                width={ASSETS.hamburgerSvg.width}
                height={ASSETS.hamburgerSvg.height}
                alt=""
                className="absolute left-0 top-0 h-[56px] w-auto"
              />
              <div className="relative w-max">
                <div className="absolute left-1/2 top-1/2 h-[2px] w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-accent-1" />
                <div className="absolute left-1/2 top-1/2 h-[2px] w-5 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-accent-1" />
              </div>
            </button>
          </div>

          <NavLinks className="relative h-0 flex-col gap-[--padding] px-[--padding] text-xl text-bg-1 md:hidden" />

          <div className="flex h-full items-center justify-center">
            <div className="flex w-full flex-col justify-evenly gap-[--padding] p-[--padding] pt-0">
              <div className="text-center text-xl text-bg-1">Get Involved</div>
              <CtaCards variant="accent" className="w-full" />
            </div>
          </div>
        </div>
      </div>
    ),
    [menuOpen, lenis]
  );

  const hideOnScrollDown = cn(
    "transition-transform duration-1000 ease-out-quint",
    scrollDir > 0 &&
      "-translate-y-full opacity-0 [transition:transform_0.5s_cubic-bezier(0.83,0,0.17,1),opacity_0.1s_0.1s]"
  );

  return (
    <nav
      className="contents"
      style={{ "--padding-nav": "clamp(1rem, 4vw, 2.5rem)" } as React.CSSProperties}
    >
      <button
        className={cn(
          "fixed right-[--padding-nav] top-[--padding-nav] z-40 flex h-14 w-14 flex-col items-center justify-center gap-1 mix-blend-difference transition-all duration-500 ease-in-out-quint hover:rotate-90",
          scrollDir < 0 && "translate-y-2 opacity-0"
        )}
        title="Menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <div className="h-[2px] w-5 bg-white" />
        <div className="h-[2px] w-5 bg-white" />
      </button>

      <div
        className={cn(
          "pointer-events-none relative z-40 flex justify-between p-[--padding-nav] pb-0",
          className
        )}
      >
        <div
          className={cn(
            "absolute left-0 top-0 flex h-full w-full items-center justify-center backdrop-blur-lg max-md:hidden",
            hideOnScrollDown
          )}
          style={{
            maskImage:
              "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.8) 40%, rgba(0, 0, 0, 0.3) 60%, rgba(0, 0, 0, 0) 75%)",
          }}
        />
        <div
          className={cn(
            "absolute left-0 top-0 flex h-full w-full items-center justify-center backdrop-blur-sm max-md:hidden",
            hideOnScrollDown
          )}
          style={{
            maskImage:
              "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.8) 40%, rgba(0, 0, 0, 0.3) 60%, rgba(0, 0, 0, 0) 75%)",
          }}
        />

        <div
          className={cn(
            "pointer-events-auto relative flex flex-col gap-1",
            hideOnScrollDown
          )}
        >
            <Link
              href="/"
              onClick={(e) => {
                if (window.location.pathname === "/") {
                  e.preventDefault();
                  lenis?.scrollTo(0);
                }
              }}
            >
              <BrandTitle className="transition-transform duration-500 ease-out-quint" />
            </Link>
        </div>

        <div className="pointer-events-auto relative flex gap-2">
          <div className={cn("md:hidden", hideOnScrollDown)}>
            <button
              className={cn(
                "relative flex h-14 w-14 items-center justify-center hover:rotate-2 pointer-events-auto transition-transform duration-500 ease-in-out-quint",
                scrollDir > 0 &&
                  "-translate-y-full !duration-300 !ease-in-out-quint"
              )}
              title="Menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <img
                src={ASSETS.hamburgerSvg.src}
                width={ASSETS.hamburgerSvg.width}
                height={ASSETS.hamburgerSvg.height}
                alt=""
                className="absolute left-0 top-0 h-[56px] w-auto"
              />
              <div className="relative flex w-max flex-col gap-1">
                <div className="h-[2px] w-5 bg-accent-1" />
                <div className="h-[2px] w-5 bg-accent-1" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {overlay}
    </nav>
  );
}
