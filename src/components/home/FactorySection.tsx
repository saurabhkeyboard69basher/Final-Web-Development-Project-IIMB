"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useInView } from "react-intersection-observer";
import { An } from "../An";
import { SpikeyOutline } from "../SpikeyOutline";
import { TiltSurface } from "../TiltSurface";
import { Paper } from "../Paper";
import { SpeechBubble } from "../SpeechBubble";
import { useSubtitleVisible } from "./Subtitle";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

function PaperDocumentPanel({
  className,
  children,
  heading,
}: {
  className?: string;
  children: React.ReactNode;
  heading?: string;
}) {
  return (
    <An.Group name="paper document panel">
      <div className={cn("relative flex flex-col gap-8 p-[--padding]", className)}>
        <SpikeyOutline className="!absolute inset-0 h-full w-full" seed={919484199} />
        <Paper
          className="!absolute inset-0 !h-full"
          topTear={false}
          bottomTear={false}
        />
        {heading && (
          <>
            <h3 className="h2 relative">{heading}</h3>
            <hr className="relative m-0 border-fg-2" />
          </>
        )}
        <div className="relative leading-none">{children}</div>
        <div className="relative m-[-2%] -mt-6 flex justify-end mix-blend-darken">
          <Image src={ASSETS.topSecretStamp} alt="" className="w-[60%]" />
        </div>
      </div>
    </An.Group>
  );
}

function GrowthHormoneCard({
  className,
  name = "growth hormone card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <div className={cn("relative flex justify-end overflow-hidden", className)}>
        <TiltSurface className="absolute inset-0">
          <Image
            src={ASSETS.factoryLab}
            alt=""
            loading="eager"
            className="h-full w-full scale-110 object-cover"
          />
        </TiltSurface>
        <div className="flex w-full max-w-[1024px] items-center justify-center px-[--padding]">
          <div className="w-full max-w-[450px]">
            <PaperDocumentPanel heading="Growth-Hormone Injection">
              <div className="flex flex-col gap-4">
                <p>
                  A process of injecting hormones into farm animals which
                  rapidly increases their growth rate.
                </p>
                <p>
                  <b>Animal cruelty concerns:</b>
                  <br />
                  Using growth hormones causes many health problems in chickens due
                  to the unnatural manipulation of their growth process. For
                  instance, the chickens&apos; joints and bones cannot handle the
                  rapid growth leading to constant pain. This is stacked upon
                  the respiratory, organ, and metabolic harm caused by the
                  hormone injections.
                </p>
              </div>
            </PaperDocumentPanel>
          </div>
        </div>
      </div>
    </An.Group>
  );
}

function FactoryFloorCard({
  className,
  name = "factory floor card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <div
        className={cn(
          "relative flex h-lvh w-full items-center justify-center overflow-hidden",
          className
        )}
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-max overflow-hidden">
            <TiltSurface className="w-max">
              <An
                as={Image}
                name="factory, floor"
                src={ASSETS.chickenFactoryFloor}
                alt=""
                className="aspect-[--aspect] min-h-full min-w-full max-w-none scale-110 h-lv-[max(100vh,calc(100vw/var(--aspect)))] w-lv-[max(100vw,calc(100vh*var(--aspect)))]"
                style={
                  {
                    "--aspect": `${ASSETS.chickenFactoryFloor.width / ASSETS.chickenFactoryFloor.height}`,
                  } as React.CSSProperties
                }
              />
            </TiltSurface>
          </div>
        </div>

        <SpeechBubble className="absolute left-[16%] top-[44%] w-[23%] min-w-[200px] -translate-y-1/2">
          I am a chicken, but is this how things are meant to be?
        </SpeechBubble>
      </div>
    </An.Group>
  );
}

function DockingNotchingCard({
  className,
  name = "docking notching card",
}: {
  className?: string;
  name?: string;
}) {
  return (
    <An.Group name={name}>
      <div
        className={cn("relative flex justify-start overflow-hidden", className)}
      >
        <TiltSurface className="absolute inset-0">
          <Image
            src={ASSETS.factoryTable}
            alt=""
            loading="eager"
            className="h-full w-full scale-110 object-cover"
          />
        </TiltSurface>
        <div className="flex w-full max-w-[1024px] items-center justify-center px-[--padding]">
          <div className="w-full max-w-[450px]">
            <PaperDocumentPanel heading="Tail Docking & Ear Notching">
              <div className="flex flex-col gap-4">
                <p>
                  A process of cutting off a portion of a chicken&apos;s tail and
                  ear shortly after birth.
                </p>
                <p>
                  <b>Animal cruelty concerns:</b>
                  <br />
                  These procedures are painful for chickens as they have nerve
                  endings in their tails and the chickens are almost never given
                  pain killers. The animal agriculture industry often puts profit
                  first, as it would be too expensive to give pain killers to the
                  chickens and ear/tail docking is perfectly “legal”.
                </p>
              </div>
            </PaperDocumentPanel>
          </div>
        </div>
      </div>
    </An.Group>
  );
}

export function FactorySection({ className }: { className?: string }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ startIndex: 1 });
  const [selectedIndex, setSelectedIndex] = useState(1);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const [, setSubtitleVisible] = useSubtitleVisible();
  const { ref: inViewRef, inView } = useInView({ threshold: 0 });

  useEffect(() => {
    setSubtitleVisible(!inView || selectedIndex === 1);
  }, [selectedIndex, setSubtitleVisible, inView]);

  return (
    <An.Group name="factory">
      <section className={cn("relative h-lv-[350vh] -mb-lvh-full", className)}>
        <div
          className="absolute left-0 h-lvh w-full top-lv-[125lvh]"
          ref={inViewRef}
        />

        <div className="absolute inset-0">
          <div
            className="sticky top-0 overflow-hidden h-lv-[100vh]"
            ref={emblaRef}
          >
            <div className="flex">
              <GrowthHormoneCard className="flex-shrink-0 flex-grow-0 basis-full" />
              <FactoryFloorCard className="flex-shrink-0 flex-grow-0 basis-full" />
              <DockingNotchingCard className="flex-shrink-0 flex-grow-0 basis-full" />
            </div>
          </div>
        </div>

        <div className="pointer-events-none relative">
          <Paper
            variant="invisible"
            className="!h-lv-[calc(250vh+var(--bottom-tear-inset))]"
            topTear={false}
            main={false}
            bottomTear={false}
            bottomTearInset
          />

          <div className="absolute inset-0">
            <div className="sticky top-0 flex flex-col justify-end">
              <div className="flex h-lvh flex-col justify-end p-[--padding]">
                <div className="pointer-events-auto flex flex-wrap justify-between gap-x-4">
                  <button
                    className={cn(
                      "mr-auto flex items-center gap-2 text-md text-bg-1 transition-all hover:gap-4",
                      selectedIndex === 1 || selectedIndex === 2
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                    onClick={() => emblaApi?.scrollPrev()}
                  >
                    <Image
                      src={ASSETS.arrowButtonLeftSvg}
                      alt=""
                      className="h-14 w-14 object-contain"
                    />
                    {selectedIndex === 2 ? "Back" : "What's going on at the lab?"}
                  </button>

                  <button
                    className={cn(
                      "ml-auto flex items-center gap-2 text-md text-bg-1 transition-all hover:gap-4",
                      selectedIndex === 1 || selectedIndex === 0
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                    onClick={() => emblaApi?.scrollNext()}
                  >
                    {selectedIndex === 0 ? "Back" : "What's going on at the back?"}
                    <Image
                      src={ASSETS.arrowButtonLeftSvg}
                      alt=""
                      className="h-14 w-14 -scale-x-100 object-contain"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </An.Group>
  );
}
