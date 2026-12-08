"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { FloatingHuftCta } from "./FloatingHuftCta";
import { FlashDealAlert } from "./FlashDealAlert";
import { WorldOfHuftDraft } from "./WorldOfHuftDraft";

export function HuftPortal() {
  const pathname = usePathname();
  if (pathname !== "/") return null;

  return (
    <>
      <FlashDealAlert />
      <FloatingHuftCta />
      <WorldOfHuftDraft />
    </>
  );
}
