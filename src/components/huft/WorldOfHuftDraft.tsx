"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  X,
} from "lucide-react";
import {
  HUFT_CATEGORIES,
  HUFT_CHAPTERS,
  HUFT_PRODUCTS,
  HUFT_REVIEWS,
  type HuftCategory,
  type HuftProduct,
} from "./huftCatalog";
import { HuftDelhiRouteSection } from "./HuftDelhiRouteSection";
import { HUFT_LIVE_DEALS } from "./FlashDealAlert";
import { Button } from "@/components/base-ui/button";
import { assetUrl, cn } from "@/lib/utils";

/** Sweeping organic wave divider inspired by RoyalBev's crimson transitions */
function WaveDivider({
  fill,
  flip = false,
  className,
}: {
  fill: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none w-full overflow-hidden leading-none",
        flip && "rotate-180",
        className
      )}
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="block h-[54px] w-full md:h-[88px]"
      >
        <path
          d="M0,48 C240,108 480,4 720,44 C960,84 1200,14 1440,56 L1440,110 L0,110 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/** Low-opacity ambient SVG graphics tailored to each category */
function CategoryBackdropArt({ category }: { category: HuftCategory["id"] }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={category}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden text-white/[0.08]"
      >
        {category === "food" && (
          <>
            <svg
              viewBox="0 0 120 120"
              className="absolute left-[6%] top-16 h-28 w-28 -rotate-12 md:h-40 md:w-40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M18 64h84l-10 30H28L18 64Z" />
              <path d="M36 52c4-10 14-14 24-14s20 4 24 14" />
              <circle cx="48" cy="48" r="3" fill="currentColor" />
              <circle cx="62" cy="44" r="3" fill="currentColor" />
              <circle cx="74" cy="49" r="3" fill="currentColor" />
            </svg>
            <svg
              viewBox="0 0 120 120"
              className="absolute right-[7%] top-20 h-28 w-28 rotate-12 md:h-40 md:w-40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M60 18v84" />
              <path d="M60 36c-14-10-28-6-32 8 14 4 24 0 32-8Z" />
              <path d="M60 56c14-10 28-6 32 8-14 4-24 0-32-8Z" />
              <path d="M60 76c-14-10-28-6-32 8 14 4 24 0 32-8Z" />
            </svg>
          </>
        )}

        {category === "treats" && (
          <>
            <svg
              viewBox="0 0 140 80"
              className="absolute left-[5%] top-20 h-24 w-36 -rotate-12 md:h-32 md:w-48"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M32 30c-8-10-22-4-18 8-8 8 2 22 14 14h84c12 8 22-6 14-14 4-12-10-18-18-8H32Z" />
            </svg>
            <svg
              viewBox="0 0 120 120"
              className="absolute right-[6%] top-16 h-28 w-28 rotate-12 md:h-36 md:w-36"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <rect x="28" y="34" width="64" height="68" rx="14" />
              <rect x="36" y="20" width="48" height="14" rx="4" />
              <path d="M46 66h28" />
            </svg>
          </>
        )}

        {category === "apparel" && (
          <>
            <svg
              viewBox="0 0 120 120"
              className="absolute left-[6%] top-16 h-28 w-28 -rotate-6 md:h-40 md:w-40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M60 22c0-7 8-10 10-4 2 5-10 10-10 16l40 22H20l40-22" />
            </svg>
            <svg
              viewBox="0 0 120 120"
              className="absolute right-[7%] top-20 h-28 w-28 rotate-12 md:h-40 md:w-40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M38 24l22 10 22-10 18 22-14 12-6-8v46H40V50l-6 8-14-12 18-22Z" />
            </svg>
          </>
        )}

        {category === "toys" && (
          <>
            <svg
              viewBox="0 0 120 120"
              className="absolute left-[6%] top-16 h-28 w-28 -rotate-12 md:h-36 md:w-36"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="60" cy="60" r="38" />
              <path d="M32 34c16 14 16 38 0 52" />
              <path d="M88 34c-16 14-16 38 0 52" />
            </svg>
            <svg
              viewBox="0 0 120 120"
              className="absolute right-[7%] top-20 h-28 w-28 rotate-12 md:h-36 md:w-36"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M60 18l11 25 27 3-20 18 5 26-23-13-23 13 5-26-20-18 27-3 11-25Z" />
            </svg>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** Aceternity & MotionSites 3D perspective + specular spotlight product stage */
function SpotlightProductStage({
  product,
  onOpenQuickView,
}: {
  product: HuftProduct;
  onOpenQuickView: (p: HuftProduct) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const spotX = useTransform(smoothX, [0, 1], [0, 100]);
  const spotY = useTransform(smoothY, [0, 1], [0, 100]);
  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${spotX}% ${spotY}%, rgba(255,255,255,0.28), transparent 72%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={() => onOpenQuickView(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenQuickView(product);
        }
      }}
      aria-label={`Inspect ${product.title}`}
      className="group relative mx-auto flex h-[310px] w-[260px] cursor-pointer items-center justify-center [perspective:1100px] sm:h-[360px] sm:w-[310px] md:h-[400px] md:w-[340px]"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative flex h-full w-full items-center justify-center rounded-xl border border-white/20 bg-[#EAE8E1] p-5 shadow-[0_24px_54px_rgba(0,0,0,0.32)] transition-shadow duration-300 group-hover:shadow-[0_32px_68px_rgba(0,0,0,0.42)]"
      >
        <motion.div
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 rounded-xl"
        />

        <div
          className="relative h-full w-full overflow-hidden rounded-lg bg-white"
          style={{ transform: "translateZ(26px)" }}
        >
          <img
            src={assetUrl(product.image)}
            alt={product.title}
            className="h-full w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        <div
          style={{ transform: "translateZ(42px)" }}
          className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#141213] px-3.5 py-1 font-sans text-xs font-medium tabular-nums text-[#EAE8E1] shadow-md"
        >
          ₹{product.price} · {product.format}
        </div>
      </motion.div>

      {/* MotionSites-style floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-9 left-1/2 h-6 w-3/4 -translate-x-1/2 rounded-full bg-black/45 blur-xl transition-transform duration-300 group-hover:scale-110"
      />
    </div>
  );
}

/** MotionSites-inspired interactive hover card for the 10-item shelf */
function ShelfThumbButton({
  item,
  index,
  active,
  onSelect,
}: {
  item: HuftProduct;
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex items-center gap-3 overflow-hidden rounded-lg border p-2.5 text-left transition-colors duration-300",
        active
          ? "border-[#EAE8E1] bg-[#EAE8E1] text-[#141213]"
          : "border-white/15 bg-black/10 text-[#EAE8E1] hover:border-white/40 hover:bg-black/20"
      )}
    >
      {active && (
        <motion.span
          layoutId="activeShelfIndicator"
          className="pointer-events-none absolute inset-y-2 left-0 w-1 rounded-r bg-[#B91C32]"
        />
      )}
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md bg-white p-1">
        <img
          src={assetUrl(item.image)}
          alt={item.shortTitle}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between font-mono text-[11px] font-normal tabular-nums opacity-65">
          <span>{index + 1}</span>
          <span className="translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
            →
          </span>
        </div>
        <div className="truncate font-sans text-sm font-medium leading-snug">
          {item.shortTitle}
        </div>
        <div className="font-sans text-xs font-normal tabular-nums opacity-75">
          ₹{item.price}
        </div>
      </div>
    </motion.button>
  );
}

export function WorldOfHuftDraft() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] =
    useState<HuftCategory["id"]>("food");
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<HuftProduct | null>(
    null
  );
  const [openChapter, setOpenChapter] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const backdropShift = useTransform(scrollYProgress, [0, 1], [-36, 36]);

  const categoryMeta = useMemo(
    () =>
      HUFT_CATEGORIES.find((c) => c.id === activeCategory) ??
      HUFT_CATEGORIES[0],
    [activeCategory]
  );

  const shelfProducts = useMemo(
    () => HUFT_PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const activeProduct = shelfProducts[slideIndex] ?? shelfProducts[0];

  const handleCategoryChange = (cat: HuftCategory["id"]) => {
    setActiveCategory(cat);
    setDirection(1);
    setSlideIndex(0);
  };

  const stepSlide = (delta: number) => {
    setDirection(delta >= 0 ? 1 : -1);
    setSlideIndex((prev) => {
      const len = shelfProducts.length;
      return (prev + delta + len) % len;
    });
  };

  const selectSlide = (idx: number) => {
    setDirection(idx >= slideIndex ? 1 : -1);
    setSlideIndex(idx);
  };

  const activeReview = HUFT_REVIEWS[reviewIndex];

  return (
    <section
      id="world-of-huft"
      ref={sectionRef}
      aria-label="World of HUFT Pet Store"
      className="relative z-20 w-full overflow-hidden bg-[#EAE8E1] font-sans text-[#141213]"
    >
      {/* ------------------------------------------------------------------ */}
      {/* BAND 1: EDITORIAL OPENER (Off-white #EAE8E1 + deep #141213 ink)    */}
      {/* ------------------------------------------------------------------ */}
      <div className="mx-auto max-w-[1320px] px-5 pt-20 pb-12 md:px-10 md:pt-28 md:pb-16">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="font-display text-[56px] font-normal leading-[0.86] tracking-normal text-[#141213] sm:text-[78px] md:text-[104px]">
              Heads Up
              <br />
              For Tails
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <p className="max-w-md text-base leading-relaxed text-[#141213]/80 md:text-lg">
              India&apos;s home-grown pet care house since 2008. Fresh-cooked
              recipes, oven-baked treats, hand-block apparel, and enrichment
              toys crafted for dogs and cats.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {HUFT_CATEGORIES.map((cat) => {
                const isSelected = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={cn(
                      "rounded-md px-3.5 py-2 text-sm font-medium transition-all duration-200",
                      isSelected
                        ? "bg-[#B91C32] text-[#EAE8E1]"
                        : "border border-[#141213]/15 bg-transparent text-[#141213] hover:border-[#141213]/60"
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* BAND 2: CRIMSON ROYALBEV-INSPIRED PRODUCT STAGE (#B91C32)          */}
      {/* ------------------------------------------------------------------ */}
      <WaveDivider fill="#B91C32" />

      <div className="relative bg-[#B91C32] px-5 pt-6 pb-16 text-[#EAE8E1] md:px-10 md:pt-10 md:pb-24">
        <div className="relative mx-auto max-w-[1320px]">
          <CategoryBackdropArt category={activeCategory} />

          {/* Huge Parallax Backdrop Word */}
          <motion.div
            style={{ x: backdropShift }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-12 flex select-none justify-center overflow-hidden"
          >
            <span className="whitespace-nowrap text-[84px] font-black uppercase tracking-[-0.04em] text-white/[0.11] sm:text-[140px] md:text-[210px]">
              {categoryMeta.backdropWord}
            </span>
          </motion.div>

          {/* Concentric Circular Target Rings behind the product */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[220px] -translate-x-1/2 -translate-y-1/2 md:top-[245px]"
          >
            <div className="h-[340px] w-[340px] rounded-full border border-white/15 sm:h-[460px] sm:w-[460px] md:h-[560px] md:w-[560px]" />
            <div className="absolute inset-8 rounded-full border border-white/15" />
            <div className="absolute inset-16 rounded-full border border-white/20" />
          </div>

          {/* Top Bar: Counter + Category Headline */}
          <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/20 pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="text-sm font-medium text-white/80">
                {categoryMeta.label}
              </div>
              <p className="mt-1 max-w-xl text-base text-white/90 md:text-lg">
                {categoryMeta.headline}
              </p>
            </div>
            <div className="flex items-center gap-4 self-start sm:self-end">
              <span className="font-mono text-sm font-normal tabular-nums text-white/90">
                {slideIndex + 1} / {shelfProducts.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Previous product"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-white/25 bg-black/10 text-white transition hover:bg-white hover:text-[#B91C32]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Next product"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-white/25 bg-black/10 text-white transition hover:bg-white hover:text-[#B91C32]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Center Interactive 3D Stage */}
          <div className="relative z-10 grid items-center gap-10 py-10 md:grid-cols-12 md:py-14">
            <div className="order-2 md:order-1 md:col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id + "-info"}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28 }}
                >
                  <h3 className="font-display text-4xl font-normal leading-[0.94] tracking-normal text-white md:text-5xl">
                    {activeProduct.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/85 md:text-base">
                    {activeProduct.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Button
                      type="button"
                      size="lg"
                      onClick={() => setQuickViewProduct(activeProduct)}
                      className="bg-[#EAE8E1] text-[#141213] hover:bg-white hover:text-[#141213]"
                    >
                      View product
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                    <span className="font-sans text-lg font-medium tabular-nums text-white">
                      ₹{activeProduct.price}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="order-1 md:order-2 md:col-span-5">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeProduct.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 48, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -48, scale: 0.94 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightProductStage
                    product={activeProduct}
                    onOpenQuickView={setQuickViewProduct}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="order-3 md:col-span-3">
              <div className="border-l border-white/20 pl-5">
                <div className="text-xs font-medium text-white/70">
                  Key details
                </div>
                <ul className="mt-3 space-y-2.5 text-sm font-normal text-white/95">
                  {activeProduct.highlights.map((hl) => (
                    <li key={hl} className="leading-snug">
                      — {hl}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive 10-Product Shelf Dock */}
          <div className="relative z-10 mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {shelfProducts.map((item, idx) => (
              <ShelfThumbButton
                key={item.id}
                item={item}
                index={idx}
                active={idx === slideIndex}
                onSelect={() => selectSlide(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* LIVE HUFT DEALS STRIP (#EAE8E1 off-white + interactive code copy)  */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-[#B91C32]">
        <WaveDivider fill="#EAE8E1" />
      </div>

      <div
        id="huft-live-deals"
        className="mx-auto max-w-[1320px] px-5 pt-10 pb-16 md:px-10 md:pt-14 md:pb-20"
      >
        <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
          <div>
            <h3 className="font-display text-4xl font-normal leading-[0.9] tracking-normal text-[#141213] md:text-6xl">
              Live HUFT Deals
            </h3>
            <p className="mt-2 text-sm text-[#141213]/75 md:text-base">
              Active offers from Heads Up For Tails — copy a code or jump straight
              to the matching shelf.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#141213]/12 border-y border-[#141213]/12">
          {HUFT_LIVE_DEALS.map((deal) => {
            const isCopied = copiedCode === deal.id;
            return (
              <motion.div
                key={deal.id}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between gap-4 py-5 md:flex-row md:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h4 className="font-sans text-lg font-medium text-[#141213] md:text-xl">
                      {deal.title}
                    </h4>
                    <span className="text-xs font-medium text-[#B91C32]">
                      {deal.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#141213]/70">
                    {deal.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <span className="font-mono text-xs font-medium text-[#141213]/75">
                    {deal.code}
                  </span>
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    onClick={() => {
                      navigator.clipboard?.writeText(deal.code);
                      setCopiedCode(deal.id);
                      setTimeout(() => setCopiedCode(null), 1800);
                    }}
                  >
                    {isCopied ? "Copied" : "Copy code"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      handleCategoryChange(deal.targetCategory);
                      document
                        .getElementById("world-of-huft")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Shop shelf →
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* BAND 3: HOUSE OF HUFT & WORLD OF HUFT (Dark Charcoal #141213)      */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-[#EAE8E1]">
        <WaveDivider fill="#141213" />
      </div>

      <div className="bg-[#141213] px-5 pt-10 pb-20 text-[#EAE8E1] md:px-10 md:pt-14 md:pb-28">
        <div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-display text-5xl font-normal leading-[0.88] tracking-normal md:text-7xl">
              House of
              <br />
              HUFT
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#EAE8E1]/75 md:text-lg">
              Started in 2008 by Rashi Narang for her dog Sara, Heads Up For
              Tails brings fresh kitchens, grooming spas, and thoughtfully built
              everyday gear under one roof.
            </p>
            <div className="mt-8 flex items-baseline gap-8 border-t border-white/15 pt-6">
              <div>
                <div className="text-3xl font-medium tabular-nums text-[#EAE8E1] md:text-4xl">
                  100+
                </div>
                <div className="mt-1 text-xs font-normal text-[#EAE8E1]/65">
                  Stores &amp; Pet Spas
                </div>
              </div>
              <div>
                <div className="text-3xl font-medium tabular-nums text-[#EAE8E1] md:text-4xl">
                  15+
                </div>
                <div className="mt-1 text-xs font-normal text-[#EAE8E1]/65">
                  Cities Across India
                </div>
              </div>
              <div>
                <div className="text-3xl font-medium tabular-nums text-[#EAE8E1] md:text-4xl">
                  2008
                </div>
                <div className="mt-1 text-xs font-normal text-[#EAE8E1]/65">
                  Founded in Delhi
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="divide-y divide-white/15 border-y border-white/15">
              {HUFT_CHAPTERS.map((chapter, idx) => {
                const isOpen = openChapter === idx;
                return (
                  <button
                    key={chapter.index}
                    type="button"
                    onClick={() => setOpenChapter(idx)}
                    className="w-full py-5 text-left transition-colors hover:bg-white/[0.03]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-xs font-bold text-[#B91C32]">
                          {chapter.index}
                        </span>
                        <span className="text-xl font-bold tracking-tight text-[#EAE8E1] md:text-2xl">
                          {chapter.title}
                        </span>
                      </div>
                      <span className="text-xl font-light text-white/60">
                        {isOpen ? "−" : "+"}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden pl-9 pt-2.5 text-sm leading-relaxed text-[#EAE8E1]/75 md:text-base"
                        >
                          {chapter.detail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* BAND 4: JOIN THE HUFT FAMILY REVIEWS & CUSTOMER CARE (#EAE8E1)     */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-[#141213]">
        <WaveDivider fill="#EAE8E1" />
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pt-10 pb-24 md:px-10 md:pt-14 md:pb-28">
        <div className="grid gap-12 border-b border-[#141213]/15 pb-14 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <h3 className="font-display text-4xl font-normal leading-[0.9] tracking-normal text-[#141213] md:text-6xl">
              Join the
              <br />
              HUFT Family
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#141213]/75 md:text-base">
              Real notes from pet parents visiting HUFT stores and kitchens
              across India.
            </p>
            <div className="mt-6 flex items-center gap-5">
              {HUFT_REVIEWS.map((rev, idx) => (
                <button
                  key={rev.author}
                  type="button"
                  onClick={() => setReviewIndex(idx)}
                  className={cn(
                    "border-b pb-0.5 text-xs font-medium transition",
                    reviewIndex === idx
                      ? "border-[#B91C32] text-[#141213]"
                      : "border-transparent text-[#141213]/55 hover:text-[#141213]"
                  )}
                >
                  {rev.author.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-7">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeReview.author}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-xl border border-white/10 bg-[#141213] p-7 text-[#EAE8E1] md:p-10"
              >
                <p className="text-lg font-normal leading-relaxed md:text-2xl">
                  &ldquo;{activeReview.quote}&rdquo;
                </p>
                <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4 text-sm">
                  <span className="font-medium text-white">
                    {activeReview.author}
                  </span>
                  <span className="text-white/70">{activeReview.city}</span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>

        {/* Customer Care, Head Office & Store Directions */}
        <div className="mt-12 grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <div className="font-display text-3xl font-normal leading-none text-[#141213]">
              Customer care &amp; directions
            </div>
            <p className="mt-2 text-sm text-[#141213]/75">
              Mon–Sun · 9:00 AM to 9:00 PM IST for orders, nutrition advice, and
              spa bookings.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 md:col-span-8">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2 font-bold text-[#B91C32]">
                <Phone className="h-4 w-4" />
                Call &amp; WhatsApp
              </div>
              <div className="font-semibold text-[#141213]">011-4084 5122</div>
              <div className="text-[#141213]/75">
                WhatsApp: +91 97175 26240
              </div>
            </div>

            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2 font-bold text-[#B91C32]">
                <Mail className="h-4 w-4" />
                Care Desk
              </div>
              <div className="font-semibold text-[#141213]">
                hello@headsupfortails.com
              </div>
              <div className="text-[#141213]/75">grc@headsupfortails.com</div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 font-bold text-[#B91C32]">
                <MapPin className="h-4 w-4" />
                Head Office &amp; Stores
              </div>
              <div className="text-[#141213]/80">
                Plot 19, Sector 18, Gurugram, Haryana 122015
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://headsupfortails.com/pages/store-locator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#B91C32] underline-offset-4 hover:underline"
                >
                  Store Locator
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://headsupfortails.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#141213] underline-offset-4 hover:underline"
                >
                  Official Site
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* BAND 5: ROUTE TO HUFT DELHI FLAGSHIP                               */}
      {/* ------------------------------------------------------------------ */}
      <WaveDivider fill="#141213" />
      <HuftDelhiRouteSection />

      {/* ------------------------------------------------------------------ */}
      {/* INTERACTIVE QUICK-VIEW MODAL                                       */}
      {/* ------------------------------------------------------------------ */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl overflow-hidden rounded-xl bg-[#EAE8E1] text-[#141213] shadow-2xl md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close product preview"
                className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-md bg-[#141213] text-[#EAE8E1] transition hover:bg-[#B91C32]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center bg-white p-8">
                <img
                  src={assetUrl(quickViewProduct.image)}
                  alt={quickViewProduct.title}
                  className="max-h-[300px] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between p-7 md:p-8">
                <div>
                  <div className="text-xs font-medium text-[#B91C32]">
                    {quickViewProduct.format}
                  </div>
                  <h4 className="mt-2 font-display text-3xl font-normal leading-[0.96] text-[#141213]">
                    {quickViewProduct.title}
                  </h4>
                  <div className="mt-3 text-xl font-medium tabular-nums text-[#B91C32]">
                    ₹{quickViewProduct.price}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#141213]/80">
                    {quickViewProduct.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm font-medium text-[#141213]/90">
                    {quickViewProduct.highlights.map((h) => (
                      <li key={h}>— {h}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`https://headsupfortails.com/products/${quickViewProduct.handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B91C32] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#9E1629]"
                  >
                    Shop on HUFT
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
