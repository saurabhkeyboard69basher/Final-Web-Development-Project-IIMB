import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const LINKS = [
  { text: "Our Planet", href: "/article/our-planet" },
  { text: "Morality", href: "/article/morality" },
];

export function NavLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-[--gap]", className)}>
      {LINKS.map((item, idx) => (
        <Link
          key={item.href}
          href={item.href}
          className="underline decoration-1 underline-offset-8 transition-all hover:underline-offset-[10px]"
          style={{ "--i": idx } as React.CSSProperties}
        >
          {item.text}
        </Link>
      ))}
    </div>
  );
}
