"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion, Variants } from "framer-motion";
import { useMemo } from "react";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  characterDelay?: number;
  delay?: number;
  yOffset?: number;
  animateByCharacter?: boolean;
  as?: React.ElementType;
}
const BlurFadeText = ({
  text,
  className,
  variant,
  characterDelay = 0.03,
  delay = 0,
  yOffset = 8,
  animateByCharacter = false,
  as: Wrapper = "div",
}: BlurFadeTextProps) => {
  const shouldReduceMotion = useReducedMotion();
  const defaultVariants: Variants = {
    hidden: { y: yOffset, opacity: 0, filter: "blur(8px)" },
    visible: { y: 0, opacity: 1, filter: "blur(0px)" },
  };
  const combinedVariants = variant || defaultVariants;
  const characters = useMemo(() => Array.from(text), [text]);

  if (animateByCharacter) {
    return (
      <Wrapper className="flex">
        <AnimatePresence>
          {characters.map((char, i) => (
            <motion.span
              key={i}
              initial={shouldReduceMotion ? false : "hidden"}
              animate="visible"
              exit={shouldReduceMotion ? undefined : "hidden"}
              variants={combinedVariants}
              transition={{
                yoyo: Infinity,
                delay: shouldReduceMotion ? 0 : delay + i * characterDelay,
                duration: shouldReduceMotion ? 0 : undefined,
                ease: "easeOut",
              }}
              className={cn("inline-block", className)}
              style={{ width: char.trim() === "" ? "0.2em" : "auto" }}
            >
              {char}
            </motion.span>
          ))}
        </AnimatePresence>
      </Wrapper>
    );
  }

  return (
    <Wrapper className="flex">
      <AnimatePresence>
        <motion.span
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          exit={shouldReduceMotion ? undefined : "hidden"}
          variants={combinedVariants}
          transition={{
            yoyo: Infinity,
            delay: shouldReduceMotion ? 0 : delay,
            duration: shouldReduceMotion ? 0 : undefined,
            ease: "easeOut",
          }}
          className={cn("inline-block", className)}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </Wrapper>
  );
};

export default BlurFadeText;
