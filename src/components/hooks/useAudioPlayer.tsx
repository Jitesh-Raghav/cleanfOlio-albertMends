"use client";

import { useEffect } from "react";

const CLICK_SOUND = "/mixkit-cool-interface-click-tone-2568.wav";
const CLICK_VOLUME = 0.35;

type AudioContextConstructor = typeof AudioContext;

export default function ClickSound() {
  useEffect(() => {
    // Decode the sound once and replay the buffer, instead of creating a new
    // <audio> element (and request) on every click. Overlapping clicks still
    // overlap, exactly like before.
    const AudioContextClass: AudioContextConstructor | undefined =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: AudioContextConstructor })
        .webkitAudioContext;

    let context: AudioContext | null = null;
    let buffer: AudioBuffer | null = null;
    let cancelled = false;

    const loadSound = async () => {
      if (!AudioContextClass) return;
      try {
        const response = await fetch(CLICK_SOUND);
        const data = await response.arrayBuffer();
        if (cancelled) return;
        context = new AudioContextClass();
        buffer = await context.decodeAudioData(data);
      } catch {
        buffer = null;
      }
    };

    // Load when the browser is idle so it never competes with first paint.
    const hasIdleCallback = typeof window.requestIdleCallback === "function";
    const idleHandle = hasIdleCallback
      ? window.requestIdleCallback(() => void loadSound(), { timeout: 3000 })
      : window.setTimeout(() => void loadSound(), 1500);

    const playFallback = () => {
      const audio = new Audio(CLICK_SOUND);
      audio.volume = CLICK_VOLUME;
      void audio.play().catch(() => undefined);
    };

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

      if (!context || !buffer) {
        playFallback();
        return;
      }

      try {
        if (context.state === "suspended") {
          void context.resume();
        }
        const source = context.createBufferSource();
        const gain = context.createGain();
        gain.gain.value = CLICK_VOLUME;
        source.buffer = buffer;
        source.connect(gain).connect(context.destination);
        source.start();
      } catch {
        playFallback();
      }
    };

    document.addEventListener("click", playClickSound);
    return () => {
      cancelled = true;
      if (hasIdleCallback) {
        window.cancelIdleCallback(idleHandle);
      } else {
        window.clearTimeout(idleHandle);
      }
      document.removeEventListener("click", playClickSound);
      void context?.close();
    };
  }, []);

  return null;
}
