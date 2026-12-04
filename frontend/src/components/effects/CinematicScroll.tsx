"use client";

import { useEffect } from "react";

export function CinematicScroll() {
  useEffect(() => {
    let cancelled = false;
    let revert: (() => void) | undefined;
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const mobile = window.matchMedia("(max-width: 720px)").matches;
        const scenes = gsap.utils.toArray<HTMLElement>(".cinematic-section");
        const sharedImage = gsap.utils.toArray<HTMLElement>(".cinematic-backdrop__image")[0];
        const sharedBackdrop = gsap.utils.toArray<HTMLElement>(".cinematic-backdrop")[0];
        const hero = document.querySelector<HTMLElement>(".hero");
        const globalLights = gsap.utils.toArray<HTMLElement>(".cinematic-backdrop__light");
        if (sharedBackdrop && hero) gsap.fromTo(sharedBackdrop,
          { opacity: 0 },
          { opacity: 1, ease: "none", scrollTrigger: {
            trigger: hero, start: "bottom top", end: "bottom top-=180", scrub: 1.2, invalidateOnRefresh: true,
          } },
        );
        if (sharedImage) gsap.fromTo(sharedImage, { yPercent: -1.5, scale: 1.045 }, { yPercent: 2.5, scale: 1.045, ease: "none", scrollTrigger: { trigger: document.documentElement, start: "top top", end: "max", scrub: 1.5 } });
        const backgroundScenes = [
          { layer: ".cinematic-backdrop__scene--city", start: "#profile", end: "#profile" },
          { layer: ".cinematic-backdrop__scene--intel", start: "#missions", end: "#missions" },
          { layer: ".cinematic-backdrop__scene--hud", start: "#loadout", end: "#loadout" },
          { layer: ".cinematic-backdrop__scene--archive", start: "#history", end: "#briefing" },
        ];
        backgroundScenes.forEach(({ layer, start, end }) => {
          const atmosphere = document.querySelector<HTMLElement>(layer);
          const startSection = document.querySelector<HTMLElement>(start);
          const endSection = document.querySelector<HTMLElement>(end);
          if (!atmosphere || !startSection || !endSection) return;

          gsap.timeline({ scrollTrigger: {
            trigger: startSection,
            start: "top 86%",
            endTrigger: endSection,
            end: "bottom 14%",
            scrub: mobile ? 1.25 : 0.9,
            invalidateOnRefresh: true,
          } })
            .to(atmosphere, { opacity: 0.56, yPercent: mobile ? 1 : 2, duration: 0.16, ease: "none" })
            .to(atmosphere, { opacity: 0.56, yPercent: mobile ? -1 : -2, duration: 0.68, ease: "none" })
            .to(atmosphere, { opacity: 0, yPercent: mobile ? -2 : -4, duration: 0.16, ease: "none" });
        });
        if (globalLights[0]) gsap.to(globalLights[0], { xPercent: mobile ? -4 : -12, yPercent: mobile ? 8 : 22, ease: "none", scrollTrigger: { trigger: document.documentElement, start: "top top", end: "max", scrub: 1.2 } });
        if (globalLights[1]) gsap.to(globalLights[1], { xPercent: mobile ? 5 : 14, yPercent: mobile ? -7 : -18, ease: "none", scrollTrigger: { trigger: document.documentElement, start: "top top", end: "max", scrub: 1.5 } });
        scenes.forEach((section, index) => {
          const atmosphere = section.querySelector<HTMLElement>(".section-atmosphere");
          const previousAtmosphere = index > 0
            ? scenes[index - 1].querySelector<HTMLElement>(".section-atmosphere")
            : null;
          const heading = section.querySelector<HTMLElement>(".section-heading");
          const cards = section.querySelectorAll<HTMLElement>(".mission-card");
          const dossierRows = section.querySelectorAll<HTMLElement>(".timeline-entry, .capability, .briefing-contact__row");

          if (atmosphere) {
            const photo = atmosphere.querySelector<HTMLElement>(".section-atmosphere__photo");
            gsap.fromTo(atmosphere,
              { opacity: 0.84, borderRadius: mobile ? "22px 22px 0 0" : "38px 38px 0 0" },
              { opacity: 0.84, borderRadius: "0px", ease: "none", immediateRender: false, scrollTrigger: {
                trigger: section, start: "top bottom", end: "top top", scrub: mobile ? 1.2 : 0.8,
              } },
            );
            if (previousAtmosphere) gsap.fromTo(previousAtmosphere,
              { scale: 1, filter: "brightness(1)" },
              { scale: mobile ? 0.985 : 0.965, filter: "brightness(0.68)", transformOrigin: "center center", ease: "none", immediateRender: false, scrollTrigger: {
                trigger: section, start: "top bottom", end: "top top", scrub: mobile ? 1.2 : 0.8,
              } },
            );
            if (photo) gsap.fromTo(photo,
              { yPercent: mobile ? -2 : -5, scale: 1.08 },
              { yPercent: mobile ? 2 : 5, scale: 1.08, ease: "none", scrollTrigger: {
                trigger: section, start: "top bottom", end: "bottom top", scrub: mobile ? 1.2 : 0.8,
              } },
            );
            const streak = atmosphere.querySelector<HTMLElement>(".section-atmosphere__streak");
            if (streak) gsap.fromTo(streak, { xPercent: mobile ? -5 : -14 }, { xPercent: mobile ? 5 : 14, ease: "none", scrollTrigger: {
              trigger: section, start: "top bottom", end: "bottom top", scrub: mobile ? 1.4 : 1,
            } });
          }

          if (heading) gsap.fromTo(heading,
            { y: mobile ? 20 : 42, autoAlpha: 0.45 },
            { y: 0, autoAlpha: 1, ease: "none", immediateRender: false, scrollTrigger: {
              trigger: section, start: "top 88%", end: "top 48%", scrub: 0.65,
            } },
          );

          if (cards.length && !section.querySelector(".mission-carousel")) gsap.fromTo(cards,
            { y: mobile ? 20 : 44, autoAlpha: 0.58 },
            { y: 0, autoAlpha: 1, ease: "none", stagger: 0.08, immediateRender: false, scrollTrigger: {
              trigger: section, start: "top 76%", end: "center 38%", scrub: mobile ? 1.1 : 0.75,
            } },
          );

          if (dossierRows.length) gsap.fromTo(dossierRows,
            { y: mobile ? 12 : 24, autoAlpha: 0.55 },
            { y: 0, autoAlpha: 1, ease: "none", stagger: 0.045, immediateRender: false, scrollTrigger: {
              trigger: section, start: "top 78%", end: "center 38%", scrub: mobile ? 1.2 : 0.8,
            } },
          );
        });
      });
      media.add("(prefers-reduced-motion: reduce)", () => {
        const hero = document.querySelector<HTMLElement>(".hero");
        const sharedBackdrop = document.querySelector<HTMLElement>(".cinematic-backdrop");
        if (!hero || !sharedBackdrop) return;
        const trigger = ScrollTrigger.create({
          trigger: hero,
          start: "bottom top",
          onEnter: () => gsap.set(sharedBackdrop, { opacity: 1 }),
          onEnterBack: () => gsap.set(sharedBackdrop, { opacity: 0 }),
        });
        return () => trigger.kill();
      });
      revert = () => media.revert();
      ScrollTrigger.refresh();
    })();
    return () => { cancelled = true; revert?.(); };
  }, []);

  return null;
}
