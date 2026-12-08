import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "crimson" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-normal transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
          variant === "default" &&
            "rounded-md bg-[#141213] text-[#EAE8E1] hover:bg-[#B91C32] hover:text-white",
          variant === "crimson" &&
            "rounded-md bg-[#B91C32] text-white hover:bg-[#991528]",
          variant === "outline" &&
            "rounded-md border border-current bg-transparent hover:bg-black/5",
          variant === "ghost" &&
            "rounded-md bg-transparent hover:bg-black/5",
          size === "default" && "h-10 px-5 py-2 text-sm",
          size === "sm" && "h-8 px-3.5 text-xs",
          size === "lg" && "h-12 px-7 text-base",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
