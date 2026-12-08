"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Undo2 } from "lucide-react";
import { Paper } from "@/components/Paper";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="relative z-10 flex h-lvh flex-col items-center justify-center p-[--padding]">
      <div className="absolute inset-0">
        <Paper topTear bottomTear />
      </div>

      <div className="relative flex flex-col items-center gap-[--gap] text-center">
        <h1 className="h1">Womp Womp…</h1>
        <div>The page you&apos;re looking for doesn&apos;t exist.</div>
        <button
          onClick={() => router.back()}
          className="font-bold uppercase underline underline-offset-8 transition-all hover:underline-offset-[10px]"
        >
          Go Back <Undo2 className="inline-block" />
        </button>
      </div>
    </div>
  );
}
