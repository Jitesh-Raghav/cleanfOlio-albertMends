"use client";

import { useEffect, useRef } from "react";

interface ProjectVideoProps {
  src: string;
  poster?: string;
  /** Start buffering earlier for cards that should be ready to play at once. */
  autoplay?: boolean;
}

/** Muted looping preview that only loads and plays while it's on screen. */
export function ProjectVideo({ src, poster, autoplay = false }: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    let inView = false;
    const play = () => {
      void videoElement.play().catch(() => {
        // Autoplay can still be blocked by browser policies.
      });
    };

    // Start buffering shortly before the card scrolls in, so playback is ready
    // when it arrives without every video downloading on page load.
    const warmUp = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        videoElement.preload = "auto";
        warmUp.disconnect();
      },
      { rootMargin: autoplay ? "800px 0px" : "400px 0px" }
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !document.hidden) {
          play();
        } else {
          videoElement.pause();
        }
      },
      { threshold: 0.25, rootMargin: "100px 0px" }
    );

    // Background tabs shouldn't keep decoding video.
    const onVisibilityChange = () => {
      if (document.hidden) {
        videoElement.pause();
      } else if (inView) {
        play();
      }
    };

    warmUp.observe(videoElement);
    observer.observe(videoElement);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      warmUp.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      videoElement.pause();
    };
  }, [src, autoplay]);

  return (
    <video
      ref={videoRef}
      src={src}
      loop
      muted
      playsInline
      poster={poster}
      preload="none"
      className="pointer-events-none mx-auto h-40 w-full object-cover object-top" // needed because random black line at bottom of video
    />
  );
}
