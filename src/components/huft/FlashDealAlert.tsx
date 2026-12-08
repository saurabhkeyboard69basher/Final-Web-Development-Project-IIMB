"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/base-ui/alert";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/base-ui/avatar";
import { Progress } from "@/components/base-ui/progress";
import { Button } from "@/components/base-ui/button";
import { assetUrl } from "@/lib/utils";

export interface HuftDealItem {
  id: string;
  title: string;
  description: string;
  code: string;
  tag: string;
  targetCategory: "food" | "treats" | "apparel" | "toys";
}

export const HUFT_LIVE_DEALS: HuftDealItem[] = [
  {
    id: "deal-treats",
    title: "Buy 4, Get 1 Free on HUFT Treats",
    description:
      "Mix and match any Yummy In My Tummy biscuits, Sara's jerky, or dehydrated chews.",
    code: "AUTO-APPLIED",
    tag: "Treats Offer",
    targetCategory: "treats",
  },
  {
    id: "deal-149",
    title: "Flat ₹149 Off orders above ₹1,799",
    description:
      "Valid across Sara's Wholesome meals, Hearty oven-baked dry food, and apparel.",
    code: "HUFT149",
    tag: "Cart Saver",
    targetCategory: "food",
  },
  {
    id: "deal-apparel",
    title: "Up to 50% Off Apparel & Toys",
    description:
      "Seasonal markdowns on Dash Dog winter jackets, rainwear, and plush squeaky toys.",
    code: "HUFT50",
    tag: "Season Drop",
    targetCategory: "apparel",
  },
  {
    id: "deal-ship",
    title: "Free Express Delivery above ₹699",
    description:
      "Same-day & next-day dispatch from Delhi NCR dark stores on eligible orders.",
    code: "FREESHIP",
    tag: "Delhi NCR",
    targetCategory: "toys",
  },
];

export function FlashDealAlert() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [dealIdx, setDealIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("world-of-huft");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setVisible(rect.top < window.innerHeight * 0.55);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!visible || dismissed) return;
    setProgress(8);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setDealIdx((i) => (i + 1) % HUFT_LIVE_DEALS.length);
          return 8;
        }
        return prev + 4;
      });
    }, 240);
    return () => clearInterval(interval);
  }, [visible, dismissed, dealIdx]);

  if (dismissed || !visible) return null;

  const deal = HUFT_LIVE_DEALS[dealIdx];

  return (
    <div className="pointer-events-none fixed left-4 top-20 z-40 w-[330px] max-w-[calc(100vw-2rem)] md:left-7 md:top-24">
      <AnimatePresence mode="wait">
        <motion.div
          key={deal.id}
          initial={{ opacity: 0, x: -20, y: -6 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.28 }}
          className="pointer-events-auto"
        >
          <Alert className="flex gap-3 pr-9">
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Close deal alert"
              className="absolute right-2.5 top-2.5 rounded-full p-1 text-[#141213]/55 transition hover:bg-black/10 hover:text-[#141213]"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <Avatar className="rounded-full">
              <AvatarImage
                src={assetUrl("/huft/huft-logo.png")}
                alt="HUFT"
                className="rounded-full"
              />
              <AvatarFallback className="text-xs">HU</AvatarFallback>
            </Avatar>

            <div className="flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-1">
                <AlertTitle>{deal.title}</AlertTitle>
                <AlertDescription>{deal.description}</AlertDescription>
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <span className="font-mono text-[11px] font-medium text-[#B91C32]">
                  {deal.code}
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="crimson"
                  onClick={() => {
                    const dealsEl = document.getElementById("huft-live-deals");
                    dealsEl?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View deal
                </Button>
              </div>

              <Progress
                value={progress}
                className="*:h-1.5"
                aria-label="Deal rotation progress"
              />
            </div>
          </Alert>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
