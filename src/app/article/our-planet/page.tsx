import type { Metadata } from "next";
import React from "react";
import { Paper } from "@/components/Paper";
import { SpikeyOutline } from "@/components/SpikeyOutline";
import { Cite } from "@/components/Cite";
import { ASSETS } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Our Planet — End Speciesism",
};

const LAND_USE_STATS = [
  {
    prefix: "Globally, animal agriculture uses",
    value: 83,
    suffix: "of the world’s farmland",
    ratio: 0.5,
    basis: "50%",
    aspect: "520 / 520",
    asset: ASSETS.sketchEarth,
  },
  {
    prefix: "but only produces",
    value: 18,
    suffix: "of our calories",
    ratio: 0.25,
    basis: "25%",
    aspect: "488 / 728",
    asset: ASSETS.sketchFire,
  },
  {
    prefix: "and only",
    value: 37,
    suffix: "of our protein",
    ratio: 0.25,
    basis: "25%",
    aspect: "512 / 520",
    asset: ASSETS.sketchBicep,
  },
];

export default function OurPlanetPage() {
  return (
    <article className="relative">
      <div className="absolute inset-0">
        <div className="sticky left-0 top-0 flex h-max w-full flex-col items-center justify-center bg-bg-1">
          <img
            src={ASSETS.coverOurPlanet.src}
            width={ASSETS.coverOurPlanet.width}
            height={ASSETS.coverOurPlanet.height}
            alt=""
            className="h-auto w-full object-cover min-h-lv-[40vh]"
          />
        </div>
      </div>

      <div className="z-10 h-lv-[15vh] max-md:h-lv-[25vh]" />
      <h1 className="h1 relative z-10 p-[--padding] text-center text-bg-1">
        Our Planet
      </h1>

      <div className="relative z-10 min-h-lvh">
        <div className="absolute inset-0">
          <Paper topTear bottomTear={false} />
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
          <article className="flex flex-wrap gap-[--padding] px-[--padding-container] min-h-lv-[calc(100vh-var(--padding)*2)] max-sm:min-h-0 flex-row mb-[--padding]">
            <div className="flex flex-grow basis-[300px] flex-col justify-between gap-8 min-h-lv-[50vh] max-sm:min-h-0">
              <img
                src={ASSETS.doubleQuoteSvg.src}
                width={ASSETS.doubleQuoteSvg.width}
                height={ASSETS.doubleQuoteSvg.height}
                alt=""
                className="w-[100px]"
              />
              <div className="flex flex-col gap-4">
                <blockquote className="h3 text-balance">
                  The &quot;single biggest way&quot; to help the planet is to go
                  vegan...
                </blockquote>
                <span className="text-balance text-md">
                  University of Oxford
                </span>
              </div>
              <span />
            </div>

            <div className="relative aspect-square flex-grow basis-[300px]">
              <img
                src={ASSETS.landscape.src}
                width={ASSETS.landscape.width}
                height={ASSETS.landscape.height}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <SpikeyOutline
                seed={508473158}
                className="!absolute inset-0 h-full w-full"
              />
            </div>
          </article>

          <section>
            <div className="flex min-h-lvh flex-col gap-[--gap] px-[--padding-container] py-[--padding]">
              <h2 className="h3">Statistics shown...</h2>

              <div className="flex flex-grow gap-4 max-lg:flex-col">
                {LAND_USE_STATS.map((stat, i) => (
                  <div
                    key={i}
                    className="flex flex-shrink basis-[--basis] flex-col items-center gap-[--gap] bg-[#DADADA] p-[--gap] text-center max-md:gap-8"
                    style={
                      {
                        "--ratio": stat.ratio,
                        "--basis": stat.basis,
                      } as React.CSSProperties
                    }
                  >
                    <div className="text-md">{stat.prefix}</div>
                    <div className="flex w-full flex-grow flex-col items-center gap-4">
                      <div className="flex items-baseline gap-1">
                        <div className="mb-4 text-[8.33em] leading-[0.4] tracking-tight max-md:text-[6.67em]">
                          {stat.value}
                        </div>
                        <div className="text-[5em] max-md:text-[3.33em]">%</div>
                      </div>
                      <div
                        className="relative my-auto w-full max-w-[350px] max-lg:max-w-[calc(700px*var(--ratio))]"
                        style={
                          {
                            "--aspect": stat.aspect,
                            "--percent": `${stat.value}%`,
                            "--clip-path":
                              "inset(calc(100% - var(--percent)) 0 0 0)",
                          } as React.CSSProperties
                        }
                      >
                        <img
                          src={stat.asset.src}
                          width={stat.asset.width}
                          height={stat.asset.height}
                          alt=""
                          className="relative h-auto opacity-20 mix-blend-darken"
                        />
                        <img
                          src={stat.asset.src}
                          width={stat.asset.width}
                          height={stat.asset.height}
                          alt=""
                          className="absolute inset-0 h-full w-full mix-blend-darken [clip-path:var(--clip-path)]"
                        />
                      </div>
                    </div>
                    <div className="text-xl">{stat.suffix}</div>
                  </div>
                ))}
              </div>

              <Cite>
                J. Poore, T. Nemecek, Reducing food’s environmental impacts
                through producers and consumers. Science360, 987-992(2018).
                DOI:10.1126/science.aaq0216
              </Cite>
            </div>

            <div className="relative flex min-h-lvh flex-col items-center gap-[--gap] p-[--padding] px-[--padding-container] text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="text-md">Moreover, it takes...</div>
                <h2 className="h3">1840 gallons of water</h2>
              </div>

              <div className="flex w-full flex-col gap-2">
                <div className="grid gap-2 mix-blend-darken brightness-75 grid-cols-auto-fit-[70px]">
                  {Array.from({ length: 115 }, (_, i) => (
                    <img
                      key={i}
                      src={ASSETS.sketchBathtub.src}
                      width={ASSETS.sketchBathtub.width}
                      height={ASSETS.sketchBathtub.height}
                      alt=""
                      className="w-full"
                    />
                  ))}
                </div>
                <div className="text-end">(Equivalent to 115 showers)</div>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="text-md">to produce</div>
                <h2 className="h3">1 pound of beef</h2>
              </div>

              <img
                src={ASSETS.sketchSteak.src}
                width={ASSETS.sketchSteak.width}
                height={ASSETS.sketchSteak.height}
                alt=""
                className="w-[200px] opacity-70 mix-blend-darken"
              />

              <p>
                <Cite>
                  U.S. Geological Survey. (n.d.). Water content of things.
                  Retrieved January 1, 2024, from{" "}
                  <a
                    href="https://water.usgs.gov/edu/activity-watercontent.php"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    https://water.usgs.gov/edu/activity-watercontent.php
                  </a>
                </Cite>
                <Cite>
                  U.S. Environmental Protection Agency. (2017, February). Shower
                  better learning resource. Retrieved January 1, 2024, from{" "}
                  <a
                    href="https://www.epa.gov/sites/default/files/2017-02/documents/ws-ourwater-shower-better-learning-resource_0.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    https://www.epa.gov/sites/default/files/2017-02/documents/ws-ourwater-shower-better-learning-resource_0.pdf
                  </a>
                </Cite>
              </p>
            </div>
          </section>

          <Paper
            variant="invisible"
            className="mb-[--padding]"
            topTear
            topTearInset={false}
            main={false}
          />

          <section className="relative h-lv-[180vh]">
            <div className="absolute inset-0">
              <Paper variant="dark" topTear bottomTear />
            </div>

            <div className="flex h-full flex-col justify-between gap-[--gap] px-[--padding-container] pb-[--padding] text-center text-bg-1">
              <h2 className="h3 relative">
                Animal agriculture is responsible for up to 91% of Amazon
                destruction.
              </h2>

              <div className="relative my-[--padding] h-full min-h-[200px]">
                <img
                  src={ASSETS.amazonDestruction.src}
                  width={ASSETS.amazonDestruction.width}
                  height={ASSETS.amazonDestruction.height}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <SpikeyOutline
                  seed={508473158}
                  className="!absolute inset-0 h-full w-full"
                />
              </div>

              <div className="relative text-lg">
                It also is responsible for more greenhouse gas emissions than
                all transportation combined.
              </div>

              <div className="relative my-[--padding] h-full min-h-[200px]">
                <img
                  src={ASSETS.greenhouseGases.src}
                  width={ASSETS.greenhouseGases.width}
                  height={ASSETS.greenhouseGases.height}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <SpikeyOutline
                  seed={508473158}
                  className="!absolute inset-0 h-full w-full"
                />
              </div>

              <p className="relative">
                <Cite>
                  Margulis, Sergio. &quot;Causes of Deforestation of the
                  Brazilian Amazon&quot;. World Bank Working Paper No. 22. 2003
                </Cite>
                <Cite>
                  Tabuchi, Hiroko, Rigny, Claire &amp; White, Jeremy.
                  &quot;Amazon Deforestation, Once Tamed, Comes Roaring
                  Back&quot;. New York Times. February 2017(New)
                </Cite>
                <Cite>
                  Bellantonio, Marisa, et al. &quot;The Ultimate Mystery Meat:
                  Exposing the Secrets Behind Burger King and Global Meat
                  Production&quot;. Mighty Earth (New)
                </Cite>
              </p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
