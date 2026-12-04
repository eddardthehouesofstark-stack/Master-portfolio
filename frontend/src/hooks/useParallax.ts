"use client";

import { useEffect, type RefObject } from "react";

/** Attach GSAP scroll parallax to descendants carrying data-parallax-speed. */
export function useParallax(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let context: { revert: () => void } | undefined;
    let cancelled = false;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        const layers = container.querySelectorAll<HTMLElement>("[data-parallax-speed]");
        layers.forEach((layer) => {
          const speed = Number(layer.dataset.parallaxSpeed ?? 0.12);
          gsap.to(layer, {
            yPercent: speed * -36,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        });
      }, container);
    })();

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [containerRef]);
}
