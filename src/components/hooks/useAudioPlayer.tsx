"use client";

import { useEffect } from "react";

const CLICK_SOUND = "/mixkit-cool-interface-click-tone-2568.wav";

export default function ClickSound() {
  useEffect(() => {
    const playClickSound = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const interactiveElement = target.closest(
        "a, button, input, select, textarea, summary, [role='button'], [role='link']"
      );

      if (!interactiveElement) {
        return;
      }

      const audio = new Audio(CLICK_SOUND);
      audio.volume = 0.35;
      void audio.play().catch(() => undefined);
    };

    document.addEventListener("click", playClickSound);
    return () => document.removeEventListener("click", playClickSound);
  }, []);

  return null;
}
