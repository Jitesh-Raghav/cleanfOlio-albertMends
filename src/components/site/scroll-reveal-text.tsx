"use client";

import { cn } from "@/lib/utils";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

interface ScrollRevealTextProps {
  /** Wrap words in *asterisks* to set them in the accent serif. */
  text: string;
  className?: string;
}

type Token = { word: string; accent: boolean };

function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  let accent = false;

  for (const raw of text.split(/\s+/).filter(Boolean)) {
    const opens = raw.startsWith("*");
    const closes = raw.replace(/[.,;:!?)]+$/, "").endsWith("*");
    if (opens) accent = true;
    tokens.push({ word: raw.replace(/\*/g, ""), accent });
    if (closes) accent = false;
  }

  return tokens;
}

function Word({
  token,
  progress,
  range,
}: {
  token: Token;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={cn(
        "mr-[0.26em] inline-block",
        token.accent && "pr-[0.04em] font-serif italic tracking-normal text-brand"
      )}
    >
      {token.word}
    </motion.span>
  );
}

/** Paragraph that lights up word by word as it scrolls through the viewport. */
export function ScrollRevealText({ text, className }: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const tokens = tokenize(text);

  if (reduceMotion) {
    return (
      <p ref={ref} className={className}>
        {tokens.map((token, index) => (
          <span
            key={index}
            className={cn("mr-[0.26em] inline-block", token.accent && "font-serif italic text-brand")}
          >
            {token.word}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {tokens.map((token, index) => {
        const start = index / tokens.length;
        return (
          <Word
            key={index}
            token={token}
            progress={scrollYProgress}
            range={[start, start + 1 / tokens.length]}
          />
        );
      })}
    </p>
  );
}
