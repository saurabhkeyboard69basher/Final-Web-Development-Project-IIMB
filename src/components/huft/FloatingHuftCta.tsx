"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useLenis } from "../LenisPageRoot";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";

export function FloatingHuftCta() {
  const lenis = useLenis();
  const [inStore, setInStore] = useState(false);

  useEffect(() => {
    const check = () => {
      const el = document.getElementById("world-of-huft");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setInStore(rect.top < window.innerHeight * 0.45);
    };
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => window.removeEventListener("scroll", check);
  }, []);

  const handleClick = () => {
    if (inStore) {
      if (lenis) lenis.scrollTo(0, { duration: 1.4 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById("world-of-huft");
      if (lenis && el) lenis.scrollTo(el, { duration: 1.4 });
      else el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      aria-label={inStore ? "Back to top of story" : "Go to World of HUFT"}
      className={cn(
        "group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border px-3.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.32)] transition-colors duration-300 md:bottom-7 md:right-7 md:px-4 md:py-2.5",
        inStore
          ? "border-white/20 bg-[#141213] text-[#EAE8E1] hover:bg-black"
          : "border-[#EAE8E1]/30 bg-[#B91C32] text-[#EAE8E1] hover:bg-[#9E1629]"
      )}
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EAE8E1]">
        <img
          src={ASSETS.sketchDanny.src}
          width={ASSETS.sketchDanny.width}
          height={ASSETS.sketchDanny.height}
          alt=""
          className="h-7 w-7 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110"
        />
      </span>

      <span className="font-sans text-sm font-bold tracking-tight md:text-[15px]">
        {inStore ? "Back to Story" : "Go to World of HUFT"}
      </span>

      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/20 transition-transform duration-300 group-hover:translate-y-0.5">
        {inStore ? (
          <ArrowUp className="h-3.5 w-3.5" />
        ) : (
          <ArrowDown className="h-3.5 w-3.5" />
        )}
      </span>
    </motion.button>
  );
}
