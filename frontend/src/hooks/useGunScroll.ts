"use client";

import { useEffect, useRef } from "react";

/** Scrub the extracted foreground gun around its original hand-grip point. */
export function useGunScroll<T extends HTMLElement>() {
  const gunRef = useRef<T>(null);

  useEffect(() => {
    const gun = gunRef.current;
    const hero = gun?.closest<HTMLElement>(".hero");
    if (!gun || !hero) return;

    let revert: (() => void) | undefined;
    let detachPivotListeners: (() => void) | undefined;
    let cancelled = false;
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const portraitImage = gun.querySelector("img");
      const setGripPivot = () => {
        if (!portraitImage?.naturalWidth || !portraitImage.naturalHeight) return;

        const width = gun.clientWidth;
        const height = gun.clientHeight;
        const scale = Math.max(width / portraitImage.naturalWidth, height / portraitImage.naturalHeight);
        const renderedWidth = portraitImage.naturalWidth * scale;
        const renderedHeight = portraitImage.naturalHeight * scale;
        const [positionX = "50%", positionY = "50%"] = getComputedStyle(portraitImage).objectPosition.split(" ");
        const offsetX = (renderedWidth - width) * (parseFloat(positionX) / 100);
        const offsetY = (renderedHeight - height) * (parseFloat(positionY) / 100);

        // This point is where the extracted original gun disappears into the hand.
        const gripX = renderedWidth * 0.378 - offsetX;
        const gripY = renderedHeight * 0.615 - offsetY;
        gun.style.transformOrigin = `${gripX}px ${gripY}px`;
      };
      setGripPivot();
      portraitImage?.addEventListener("load", setGripPivot);
      ScrollTrigger.addEventListener("refreshInit", setGripPivot);
      window.addEventListener("resize", setGripPivot);
      detachPivotListeners = () => {
        portraitImage?.removeEventListener("load", setGripPivot);
        ScrollTrigger.removeEventListener("refreshInit", setGripPivot);
        window.removeEventListener("resize", setGripPivot);
      };

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const smallScreen = window.matchMedia("(max-width: 720px)").matches;
        const settle = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: smallScreen ? 1.25 : 1.05,
            invalidateOnRefresh: true,
          },
        });

        // Negative rotation drops the left-facing muzzle around the grip pivot.
        // Scroll scrub reverses this exact arc, returning to the untouched source pose at 0.
        settle.to(gun, {
          rotation: smallScreen ? -27 : -34,
          duration: 0.82,
          ease: "none",
        });
        settle.to(gun, {
          rotation: smallScreen ? -24 : -30,
          duration: 0.18,
          ease: "power1.out",
        });
      });
      revert = () => media.revert();
      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      revert?.();
      detachPivotListeners?.();
    };
  }, []);

  return gunRef;
}
