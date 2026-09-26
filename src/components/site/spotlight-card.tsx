"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

/** A surface whose border and fill glow toward the cursor (styles in `.spotlight`). */
export const SpotlightCard = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, onPointerMove, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("spotlight", className)}
    onPointerMove={(event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      onPointerMove?.(event);
    }}
    {...props}
  />
));

SpotlightCard.displayName = "SpotlightCard";
