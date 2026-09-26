import BlurFade from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  label: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <BlurFade inView className={cn("mb-10 sm:mb-14", className)}>
      <div className="flex items-center gap-4">
        <p className="eyebrow shrink-0">
          <span className="text-brand">({index})</span>&nbsp;&nbsp;{label}
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
      </div>

      {(title || action) && (
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            {title && (
              <h2 className="text-balance font-display text-[2.6rem] font-medium leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {description}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
    </BlurFade>
  );
}

/** Serif-italic accent for words inside display headings. */
export function Accent({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <em className={cn("pr-[0.05em] font-serif font-normal italic tracking-[-0.01em] text-brand", className)}>
      {children}
    </em>
  );
}
