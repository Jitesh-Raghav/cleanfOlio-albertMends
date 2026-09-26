"use client";

import { LoomEmbed } from "@/components/loom-embed";
import { DATA } from "@/data/resume";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const EMBED_SRC = `${DATA.loomUrl.replace(
  "https://www.loom.com/share/",
  "https://www.loom.com/embed/"
)}?hide_owner=true&hide_share=true&hide_title=true&cc_load_policy=1&speed=2&autoplay=1`;

interface WalkthroughDialogProps {
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

/** Trigger that opens the Loom walkthrough in a modal; the video only loads once opened. */
export function WalkthroughDialog({ children, className, ...props }: WalkthroughDialogProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={className}
        {...props}
      >
        {children}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[2000] flex items-center justify-center p-4 sm:p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/80 backdrop-blur-md"
                  onClick={() => setOpen(false)}
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Portfolio walkthrough"
                  initial={{ opacity: 0, y: 32, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className="relative w-full max-w-5xl"
                >
                  <div className="mb-3 flex items-center justify-between gap-3 text-white">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
                      <span className="text-brand">●</span>&nbsp; Walkthrough
                    </p>
                    <div className="flex items-center gap-2">
                      <a
                        href={DATA.loomUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 px-3.5 text-xs text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        Open in Loom
                        <ArrowUpRight className="size-3.5" />
                      </a>
                      <button
                        ref={closeRef}
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Close walkthrough"
                        className="inline-flex size-9 items-center justify-center rounded-full bg-white text-black transition-transform hover:rotate-90"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_120px_-20px_rgba(255,106,61,0.35)] sm:rounded-3xl">
                    <LoomEmbed src={EMBED_SRC} />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
