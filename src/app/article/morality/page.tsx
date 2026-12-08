"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Paper } from "@/components/Paper";
import { SpikeyOutline } from "@/components/SpikeyOutline";
import { ASSETS, type MediaAsset } from "@/lib/assets";
import { assetUrl, cn } from "@/lib/utils";

function QuoteSlide({
  quote,
  author,
  src,
  className,
}: {
  quote: string;
  author: string;
  src: MediaAsset;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex flex-wrap gap-[--padding] px-[--padding-container] min-h-lv-[calc(100vh-var(--padding)*2)] max-sm:min-h-0 flex-row",
        className
      )}
    >
      <div className="flex flex-grow basis-[300px] flex-col justify-between gap-8 min-h-lv-[50vh] max-sm:min-h-0">
        <img
          src={ASSETS.doubleQuoteSvg.src}
          width={ASSETS.doubleQuoteSvg.width}
          height={ASSETS.doubleQuoteSvg.height}
          alt=""
          className="w-[100px]"
        />
        <div className="flex flex-col gap-4">
          <blockquote className="h3 text-balance">{quote}</blockquote>
          <span className="text-balance text-md">{author}</span>
        </div>
        <span />
      </div>

      <div className="relative aspect-square flex-grow basis-[300px]">
        <img
          src={src.src}
          width={src.width}
          height={src.height}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <SpikeyOutline
          seed={508473158}
          className="!absolute inset-0 h-full w-full"
        />
      </div>
    </article>
  );
}

const QUOTES = [
  {
    quote:
      '"The greatness of a nation and its moral progress can be judged by the way its animals are treated."',
    author: "Gandhi",
    src: ASSETS.portraitGandhi,
  },
  {
    quote:
      '"As long as men massacre animals. They will kill each other. Indeed, he who sows the seeds of murder and pain cannot reap the joy of love."',
    author: "Pythagoras",
    src: ASSETS.portraitPythagoras,
  },
  {
    quote:
      '"The question is not, Can they reason? nor, Can they talk? but can they suffer?"',
    author: "Jeremy Bentham",
    src: ASSETS.portraitJeremyBentham,
  },
  {
    quote:
      '"I have from an early age abjured the use of meat, and the time will come when men such as I will look upon the murder of animals as they now look upon the murder of men."',
    author: "Leonardo Da Vinci",
    src: ASSETS.portraitLeonardoDaVinci,
  },
  {
    quote:
      '"You have just dined, and however scrupulously the slaughterhouse is concealed in the graceful distance of miles, there is complicity."',
    author: "Ralph Waldo Emerson",
    src: ASSETS.portraitRalphWaldoEmerson,
  },
  {
    quote:
      '"Never, never be afraid to do what’s right, especially if the well-being of a person or animal is at stake."',
    author: "Martin Luther King Jr.",
    src: ASSETS.portraitMartinLutherKingJr,
  },
];

const SLAUGHTER_CARDS = [
  {
    asset: ASSETS.sketchPig,
    age: "6 months",
    expectancy: "Pigs' life expectancy: 12 years",
  },
  {
    asset: ASSETS.sketchChicken,
    age: "7 weeks",
    expectancy: "Chickens' life expectancy: 8 years",
  },
];

export default function MoralityPage() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  return (
    <article className="relative">
      <div className="absolute inset-0">
        <div className="sticky left-0 top-0 flex h-max w-full flex-col items-center justify-center bg-bg-1">
          <img
            src={ASSETS.coverMorality.src}
            width={ASSETS.coverMorality.width}
            height={ASSETS.coverMorality.height}
            alt=""
            className="h-auto w-full object-cover min-h-lv-[40vh]"
          />
        </div>
      </div>

      <div className="z-10 h-lv-[15vh] max-md:h-lv-[25vh]" />
      <h1 className="h1 relative z-10 p-[--padding] text-center text-bg-1">
        Morality
      </h1>

      <div className="relative z-10 min-h-lvh">
        <div className="absolute inset-0">
          <Paper topTear bottomTear />
        </div>

        <Paper
          variant="invisible"
          topTear
          topTearInset={false}
          main={false}
        />

        <div
          className="relative"
          style={
            {
              "--padding": "clamp(1.5rem, 5vw, 6rem)",
              "--gap": "calc(var(--padding) / 2)",
              "--padding-container":
                "max(var(--padding), calc((100 * var(--lvw) - var(--max-width-container)) / 2))",
            } as React.CSSProperties
          }
        >
          <section className="flex gap-[--padding] px-[--padding-container] pb-[--padding] max-md:flex-col">
            <div className="flex flex-grow items-center">
              <div
                className="relative"
                style={
                  {
                    "--aspect": "1 / 1",
                    "--percent": "96%",
                    "--clip-path": "inset(0 calc(100% - var(--percent)) 0 0)",
                  } as React.CSSProperties
                }
              >
                <img
                  src={assetUrl("/media/india-sketch-map.jpg")}
                  width={1024}
                  height={1024}
                  alt="Sketch map of India"
                  className="relative h-auto opacity-20 mix-blend-darken"
                />
                <img
                  src={assetUrl("/media/india-sketch-map.jpg")}
                  width={1024}
                  height={1024}
                  alt="Sketch map of India"
                  className="absolute inset-0 h-full w-full mix-blend-darken [clip-path:var(--clip-path)]"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-[--padding]">
              <span />
              <div className="flex flex-col justify-center gap-4 max-md:items-center max-md:text-center">
                <div className="flex items-baseline gap-1">
                  <div className="mb-4 text-[8.33em] leading-[0.4] tracking-tight max-md:text-[6.67em]">
                    96
                  </div>
                  <div className="text-[5em] max-md:text-[3.33em]">%</div>
                </div>
                <span className="h3">
                  of animals killed for food in India are factory farmed.
                </span>
              </div>
              <span />
            </div>
          </section>

          <div className="flex flex-col gap-[--gap] px-[--padding-container] py-[--padding]">
            <div className="text-center text-md">
              While most of them have a long life expectancy,
              <br />
              we humans, chose to end it early for them...
            </div>
            <div className="flex gap-4 max-sm:mt-[--gap] max-sm:flex-col">
              {SLAUGHTER_CARDS.map((card, i) => (
                <div key={i} className="flex flex-grow flex-col gap-4">
                  <div className="relative">
                    <img
                      src={ASSETS.paperSquarePlateForeground.src}
                      width={ASSETS.paperSquarePlateForeground.width}
                      height={ASSETS.paperSquarePlateForeground.height}
                      alt=""
                    />
                    <div className="absolute inset-0 flex flex-col gap-[--gap] p-[--gap]">
                      <div>Slaughter age:</div>
                      <div className="relative flex-grow">
                        <img
                          src={card.asset.src}
                          width={card.asset.width}
                          height={card.asset.height}
                          alt=""
                          className="absolute inset-0 h-full w-full object-contain mix-blend-darken"
                        />
                      </div>
                    </div>
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-12.6deg] whitespace-nowrap text-[clamp(4rem,10vw,10rem)] tracking-tight text-[#F32929] mix-blend-multiply max-sm:text-[clamp(4rem,30vw,10rem)]">
                      {card.age}
                    </div>
                  </div>
                  <div className="text-center">{card.expectancy}</div>
                </div>
              ))}
            </div>
          </div>

          <section ref={emblaRef} className="relative overflow-hidden">
            <div className="flex py-[--padding]">
              {QUOTES.map((q, idx) => (
                <QuoteSlide
                  key={idx}
                  quote={q.quote}
                  author={q.author}
                  src={q.src}
                  className="ml-[--padding-container] flex-shrink-0 flex-grow-0 basis-full"
                />
              ))}
            </div>

            <div className="absolute bottom-[--padding] left-[--padding-container] flex gap-1">
              <button
                type="button"
                aria-label="Previous quote"
                onClick={() => emblaApi?.scrollPrev()}
              >
                <img
                  src={ASSETS.arrowFilledRightSvg.src}
                  width={ASSETS.arrowFilledRightSvg.width}
                  height={ASSETS.arrowFilledRightSvg.height}
                  alt=""
                  className="h-14 w-14 -scale-x-100 object-contain"
                />
              </button>
              <button
                type="button"
                aria-label="Next quote"
                onClick={() => emblaApi?.scrollNext()}
              >
                <img
                  src={ASSETS.arrowFilledRightSvg.src}
                  width={ASSETS.arrowFilledRightSvg.width}
                  height={ASSETS.arrowFilledRightSvg.height}
                  alt=""
                  className="h-14 w-14 object-contain"
                />
              </button>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
