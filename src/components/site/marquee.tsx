import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: readonly string[];
  reverse?: boolean;
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
  itemClassName?: string;
}

export function Marquee({
  items,
  reverse = false,
  duration = 40,
  className,
  itemClassName,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "mask-fade-x group flex gap-[var(--marquee-gap)] overflow-hidden [--marquee-gap:2rem] sm:[--marquee-gap:3rem]",
        className
      )}
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
    >
      {/* Two identical tracks: the second one fills the gap as the first scrolls away. */}
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className={cn(
            "flex min-w-full shrink-0 animate-marquee items-center justify-around gap-[var(--marquee-gap)] group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]"
          )}
        >
          {items.map((item) => (
            <li
              key={item}
              className={cn(
                "flex shrink-0 items-center gap-[var(--marquee-gap)] whitespace-nowrap",
                itemClassName
              )}
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[0.6em] text-brand">
                ✦
              </span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
