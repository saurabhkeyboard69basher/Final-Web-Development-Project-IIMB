"use client";

import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Paper } from "@/components/Paper";
import { SpikeyOutline } from "@/components/SpikeyOutline";
import { Cite } from "@/components/Cite";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

const EXPERT_QUOTES = [
  {
    quote:
      '"It is the position of the Academy of Nutrition and Dietetics that appropriately planned vegetarian, including vegan, diets are healthful, nutritionally adequate, and may provide health benefits for the prevention and treatment of certain diseases. These diets are appropriate for all stages of the life cycle, including pregnancy, lactation, infancy, childhood, adolescence, older adulthood, and for athletes."',
    author: "Academy of Nutrition and Dietetics",
    logo: ASSETS.logoEatRight,
  },
  {
    quote:
      '"With good planning and an understanding of what makes up a healthy, balanced vegan diet, you can get all the nutrients your body needs."',
    author: "The British National Health Service",
    logo: ASSETS.logoNhsEngland,
  },
  {
    quote:
      '"A well-planned, balanced vegetarian or vegan diet can be nutritionally adequate ... Studies of UK vegetarian and vegan children have revealed that their growth and development are within the normal range."',
    author: "The British Nutrition Foundation",
    logo: ASSETS.logoBritishNutritionFoundation,
  },
  {
    quote:
      '"Vegan diets are a type of vegetarian diet, where only plant-based foods are eaten. They differ to other vegetarian diets in that no animal products are usually consumed or used. Despite these restrictions, with good planning it is still possible to obtain all the nutrients required for good health on a vegan diet."',
    author: "The Dietitians Association of Australia",
    logo: ASSETS.logoDaa,
  },
  {
    quote:
      '"Vegetarian diets can meet all the recommendations for nutrients. The key is to consume a variety of foods and the right amount of foods to meet your calorie needs. Follow the food group recommendations for your age, sex, and activity level to get the right amount of food and the variety of foods needed for nutrient adequacy. Nutrients that vegetarians may need to focus on include protein, iron, calcium, zinc, and vitamin B12."',
    author: "The United States Department of Agriculture",
    logo: ASSETS.logoUsda,
  },
  {
    quote:
      '"A well-planned vegetarian diet can meet the needs of people of all ages, including children, teenagers, and pregnant or breast-feeding women. The key is to be aware of your nutritional needs so that you plan a diet that meets them."',
    author: "The Mayo Clinic",
    logo: ASSETS.logoMayoClinic,
  },
  {
    quote:
      '"Vegetarian diets can provide all the nutrients you need at any age, as well as some additional health benefits."',
    author: "The Heart and Stroke Foundation of Canada",
    logo: ASSETS.logoHeartAndStroke,
  },
];

const HEALTH_FACTS = [
  {
    index: "01",
    quote: "Chicken and cow have the same amount of cholesterol.",
    source:
      "University of California San Francisco. (2019, June 4). Red and White Meats Are Equally Bad for Cholesterol",
    src: ASSETS.graphicMeat,
    direction: "image-text" as const,
  },
  {
    index: "02",
    quote: "Milk does NOT build strong bones in humans.",
    source:
      "Harvard T.H. Chan School of Public Health. (n.d.). Dairy. The Nutrition Source.",
    src: ASSETS.graphicMilk,
    direction: "text-image" as const,
  },
  {
    index: "03",
    quote:
      "Vegan diets show a decreased risk of heart disease, cancer, obesity, diabetes, and overall mortality.",
    source:
      "The American Journal of Clinical Nutrition (2009). Health effects of vegan diets.",
    src: ASSETS.graphicVegetables,
    direction: "image-text" as const,
  },
  {
    index: "04",
    quote: "Many types of plants are complete sources of protein.",
    source:
      "Langyan S, Yadava P, Khan FN, Dar ZA, Singh R, Kumar A. Sustaining Protein Nutrition Through Plant-Based Foods. Front Nutr. 2022 Jan 18;8:772573. doi: 10.3389/fnut.2021.772573. PMID: 35118103; PMCID: PMC8804093",
    src: ASSETS.graphicSalad,
    direction: "text-image" as const,
  },
];

function ExpertsCarousel({ className }: { className?: string }) {
  const [selected, setSelected] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <div className={cn("flex flex-col gap-[--padding]", className)}>
      <div
        ref={emblaRef}
        className="overflow-hidden [mask-image:linear-gradient(to_right,#fff0,#fff_10%,#fff_90%,#fff0)]"
      >
        <div className="flex [&>*]:flex-shrink-0 [&>*]:flex-grow-0">
          {EXPERT_QUOTES.map((item, idx) => (
            <div
              key={idx}
              className="relative mx-[--padding-container] flex w-[80%] max-w-screen-lg flex-col gap-[--gap] max-lg:max-w-screen-sm max-md:max-w-[400px]"
            >
              <img
                src={ASSETS.doubleQuoteSvg.src}
                width={ASSETS.doubleQuoteSvg.width}
                height={ASSETS.doubleQuoteSvg.height}
                alt=""
                className="w-[clamp(4rem,8vw,8rem)] object-cover"
              />
              <div className="flex flex-grow flex-col justify-between gap-[--gap] text-xl leading-none max-md:text-lg max-sm:text-md">
                <p>{item.quote}</p>
                <Cite>{item.author}</Cite>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex flex-wrap justify-center gap-4 px-[--padding-container]">
        {EXPERT_QUOTES.map((item, idx) => (
          <button
            key={idx}
            type="button"
            className={cn(
              "relative transition-transform active:scale-95",
              idx % 2 === 0 ? "hover:rotate-2" : "hover:-rotate-2"
            )}
            onClick={() => emblaApi?.scrollTo(idx)}
          >
            <img
              src={ASSETS.paperTag.src}
              width={ASSETS.paperTag.width}
              height={ASSETS.paperTag.height}
              alt=""
              className="w-[300px] max-lg:w-[200px] max-md:w-[150px]"
            />
            <div className="absolute inset-0 p-4 max-md:p-2">
              <img
                src={item.logo.src}
                width={item.logo.width}
                height={item.logo.height}
                alt={item.author}
                className={cn(
                  "h-full w-full object-contain transition-all duration-500 ease-out",
                  idx === selected
                    ? "mix-blend-multiply"
                    : "opacity-30 mix-blend-luminosity"
                )}
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HealthPage() {
  return (
    <article className="relative">
      <div className="absolute inset-0">
        <div className="sticky left-0 top-0 flex h-max w-full flex-col items-center justify-center bg-bg-1">
          <img
            src={ASSETS.coverHealth.src}
            width={ASSETS.coverHealth.width}
            height={ASSETS.coverHealth.height}
            alt=""
            className="h-auto w-full object-cover min-h-lv-[40vh]"
          />
        </div>
      </div>

      <div className="z-10 h-lv-[15vh] max-md:h-lv-[25vh]" />
      <h1 className="h1 relative z-10 p-[--padding] text-center text-bg-1">
        Health
      </h1>

      <div className="relative z-10 min-h-lvh">
        <div className="absolute inset-0">
          <Paper topTear={false} topTearOutset bottomTear />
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
          <section className="relative min-h-lvh">
            <div className="absolute inset-0">
              <Paper variant="dark" topTear bottomTear />
            </div>

            <div className="flex h-full flex-col justify-between gap-[--padding] text-bg-1">
              <div className="relative flex items-center gap-[--gap]">
                <hr className="flex-grow border-b border-bg-2/50" />
                <h2 className="h2 w-max max-w-[calc(var(--width-container)-var(--padding)*2)] text-balance text-center text-[1.75rem] text-base leading-tight text-bg-2 max-md:text-sm max-md:leading-tight">
                  Do you think people need animal products?
                  <br />
                  Let&apos;s see what the experts have to say...
                </h2>
                <hr className="flex-grow border-b border-bg-2/50" />
              </div>

              <ExpertsCarousel className="flex-shrink-0" />
            </div>
          </section>

          <Paper
            variant="invisible"
            className="pb-[--padding]"
            topTear={false}
            main={false}
            bottomTear={false}
            bottomTearOutset
          />

          <section className="flex flex-col gap-[--padding] pb-[--padding] min-h-lv-[calc(100vh-var(--padding)*2)]">
            {HEALTH_FACTS.map((fact) => (
              <article
                key={fact.index}
                className={cn(
                  "flex flex-wrap gap-[--padding] px-[--padding-container] min-h-lv-[calc(100vh-var(--padding)*2)] max-sm:min-h-0",
                  fact.direction === "image-text"
                    ? "flex-row-reverse"
                    : "flex-row"
                )}
              >
                <div className="flex flex-grow basis-[300px] flex-col justify-between gap-8 min-h-lv-[50vh] max-sm:min-h-0">
                  <span />
                  <div className="flex flex-col gap-4">
                    <span className="text-sm">{fact.index}</span>
                    <blockquote className="h3 text-balance">
                      {fact.quote}
                    </blockquote>
                  </div>
                  <Cite>{fact.source}</Cite>
                </div>

                <div className="relative aspect-square flex-grow basis-[300px]">
                  <img
                    src={fact.src.src}
                    width={fact.src.width}
                    height={fact.src.height}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <SpikeyOutline
                    seed={508473158}
                    className="!absolute inset-0 h-full w-full"
                  />
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
    </article>
  );
}
