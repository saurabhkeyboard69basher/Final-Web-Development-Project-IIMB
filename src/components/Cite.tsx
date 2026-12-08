import React from "react";
import { BookMarked } from "lucide-react";
import { cn } from "@/lib/utils";

export function Cite({
  children,
  className,
  ...rest
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <cite
      className={cn(
        "inline-flex gap-1 text-start text-xs italic text-fg-2 drop-shadow-sm max-sm:text-[0.75rem]",
        className
      )}
      {...rest}
    >
      <BookMarked className="flex-shrink-0" size="0.7em" />
      <span>{children}</span>
    </cite>
  );
}
