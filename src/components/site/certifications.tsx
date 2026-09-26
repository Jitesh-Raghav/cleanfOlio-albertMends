import BlurFade from "@/components/magicui/blur-fade";
import { SpotlightCard } from "@/components/site/spotlight-card";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

type Certification = {
  title: string;
  dates: string;
  location: string;
  description?: string;
  image?: string;
};

const INITIAL_COUNT = 6;

function CertificationCard({ item }: { item: Certification }) {
  return (
    <SpotlightCard className="flex h-full flex-col rounded-[1.5rem] border border-border/70 bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <span className="relative block size-11 shrink-0 overflow-hidden rounded-xl border border-border/70 bg-white">
          {item.image ? (
            <Image src={item.image} alt="" fill sizes="44px" className="object-contain p-1" />
          ) : (
            <span className="flex size-full items-center justify-center font-display text-lg text-black">
              {item.title[0]}
            </span>
          )}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          {item.dates}
        </span>
      </div>
      <h3 className="mt-5 font-display text-lg font-medium leading-snug tracking-tight">{item.title}</h3>
      <p className="mt-1 text-xs font-medium text-brand">{item.location}</p>
      {item.description && (
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
      )}
    </SpotlightCard>
  );
}

export function Certifications({ items }: { items: readonly Certification[] }) {
  const initial = items.slice(0, INITIAL_COUNT);
  const rest = items.slice(INITIAL_COUNT);
  const grid = "grid gap-3 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div>
      <ul className={grid}>
        {initial.map((item, index) => (
          <li key={item.title + item.dates}>
            <BlurFade inView delay={index * 0.04} className="h-full">
              <CertificationCard item={item} />
            </BlurFade>
          </li>
        ))}
      </ul>

      {rest.length > 0 && (
        <details className="group mt-3">
          <summary className="mx-auto mt-8 flex w-fit cursor-pointer list-none items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-foreground/[0.04] [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show {rest.length} more</span>
            <span className="hidden group-open:inline">Show fewer</span>
            <ChevronDown className="size-4 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <ul className={`${grid} mt-8`}>
            {rest.map((item) => (
              <li key={item.title + item.dates}>
                <CertificationCard item={item} />
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
