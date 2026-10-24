"use client";

import { Play, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type LoomEmbedProps = {
  src: string;
};

export function LoomEmbed({ src }: LoomEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldMount, setShouldMount] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Loom's player pulls in a lot of script, so only create the iframe once the
  // section is about to scroll into view (native lazy loading starts far earlier).
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!("IntersectionObserver" in window)) {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative aspect-video w-full overflow-hidden bg-[#161616]">
      <div
        aria-hidden={isLoaded}
        className={`absolute inset-0 z-10 flex items-center justify-center bg-[radial-gradient(circle_at_72%_20%,rgba(249,115,22,0.22),transparent_34%),linear-gradient(135deg,#111111_0%,#242424_100%)] transition-opacity duration-500 ${isLoaded ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="relative flex flex-col items-center gap-4 px-6 text-center">
          <div className="relative">
            <div className="absolute -inset-3 animate-pulse rounded-full bg-orange-400/20 blur-xl" />
            <Image
              src="/me.png"
              alt="Jitesh Raghav"
              width={76}
              height={76}
              className="relative size-[76px] rounded-full border-2 border-orange-300/80 object-cover shadow-[0_0_30px_rgba(249,115,22,0.28)]"
            />
            <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full border-2 border-[#191919] bg-orange-500 text-white shadow-lg">
              <Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" />
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">A quick tour of my work</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-white/60">
              <Sparkles className="size-3" aria-hidden="true" />
              Loading the walkthrough...
            </p>
          </div>
          <div className="h-1 w-24 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-1/2 animate-[pulse_1.4s_ease-in-out_infinite] rounded-full bg-orange-400" />
          </div>
        </div>
      </div>

      {shouldMount && (
        <iframe
          src={src}
          title="Portfolio walkthrough video"
          allow="fullscreen; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          className={`relative z-0 h-full w-full border-0 transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
