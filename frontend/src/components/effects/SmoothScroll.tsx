"use client";

import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";

export function SmoothScroll() {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (reduceMotion) return;
    let lenis: Lenis | null = null;
    let frame = 0;
    let detachScrollTrigger: (() => void) | undefined;
    const stop = () => {
      cancelAnimationFrame(frame);
      detachScrollTrigger?.();
      detachScrollTrigger = undefined;
      lenis?.destroy();
      lenis = null;
    };
    const start = async () => {
      if (lenis) return;
      const activeLenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.82 });
      lenis = activeLenis;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (lenis !== activeLenis) return;
      gsap.registerPlugin(ScrollTrigger);
      const updateScrollTrigger = () => ScrollTrigger.update();
      activeLenis.on("scroll", updateScrollTrigger);
      detachScrollTrigger = () => activeLenis.off("scroll", updateScrollTrigger);
      const raf = (time: number) => { activeLenis.raf(time); frame = requestAnimationFrame(raf); };
      frame = requestAnimationFrame(raf);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener("014-enter-site", start);
    window.addEventListener("014-exit-site", stop);
    if (document.querySelector(".portfolio-content.is-ready")) start();
    return () => {
      window.removeEventListener("014-enter-site", start);
      window.removeEventListener("014-exit-site", stop);
      stop();
    };
  }, [reduceMotion]);
  return null;
}
