import { DATA } from "@/data/resume";
import { ArrowUp } from "lucide-react";
import Link from "next/link";

export function SiteFooter() {
  const socials = Object.values(DATA.contact.social).filter((social) => social.navbar);

  return (
    <footer className="relative overflow-hidden border-t border-border/70">
      <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-2xl font-medium tracking-tight">
              Have an idea? <span className="font-serif italic text-brand">Let&apos;s talk.</span>
            </p>
            <a
              href={`mailto:${DATA.contact.email}`}
              className="mt-3 inline-block text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-brand"
            >
              {DATA.contact.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-16 gap-y-2 text-sm">
            <p className="eyebrow col-span-2 mb-2">Elsewhere</p>
            {socials.map((social) => (
              <Link
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {social.name === "Jitesh Resume" ? "Résumé" : social.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 py-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <p>© {new Date().getFullYear()} {DATA.name}</p>
          <p className="hidden sm:block">Designed &amp; built in India</p>
          <a href="#" className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
            Back to top
            <ArrowUp className="size-3 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the footer edge. */}
      <div aria-hidden="true" className="pointer-events-none select-none pb-24 sm:pb-20">
        <p className="-mb-[0.18em] whitespace-nowrap text-center bg-gradient-to-b from-foreground/[0.14] via-foreground/[0.05] to-transparent bg-clip-text font-display text-[19vw] font-semibold leading-[0.8] tracking-[-0.05em] text-transparent">
          {DATA.name.split(" ")[0]}
          <span className="text-brand/40">.</span>
        </p>
      </div>
    </footer>
  );
}
