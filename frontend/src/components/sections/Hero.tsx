"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/data/profile";
import { ParallaxLayer } from "@/components/effects/ParallaxLayer";
import { SmokeOverlay } from "@/components/effects/SmokeOverlay";
import { ScrollIndicator } from "@/components/effects/ScrollIndicator";
import { Button } from "@/components/ui/Button";
import { useGunScroll } from "@/hooks/useGunScroll";

export function Hero() {
  const gunRef = useGunScroll<HTMLDivElement>();
  const reduceMotion = useReducedMotion();
  const rise = reduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <ParallaxLayer className="hero__scene">
        <div className="hero__skyline" data-parallax-speed="0.35" />
        <div className="hero__light-streak hero__light-streak--one" data-parallax-speed="0.55" />
        <div className="hero__light-streak hero__light-streak--two" data-parallax-speed="0.22" />
        <div className="hero__poster-number" data-parallax-speed="0.12" aria-hidden="true">014</div>
        <div className="hero__portrait-wrap">
          <div className="hero__portrait-frame">
            <Image
              src="/images/agent-portrait-plate.png"
              alt="Pragadeesh in a tuxedo against a cinematic gun-barrel backdrop"
              fill
              sizes="100vw"
              priority
            />
            <div ref={gunRef} className="hero__gun-layer" aria-hidden="true">
              <Image src="/images/agent-gun-cutout.png" alt="" fill sizes="100vw" priority />
            </div>
            <span className="hero__portrait-caption">Agent 014 / Coimbatore</span>
          </div>
        </div>
        <SmokeOverlay />
      </ParallaxLayer>

      <div className="hero__topline">
        <span>Independent creative operative</span>
        <span>Coimbatore · India</span>
      </div>

      <div className="hero__content">
        <motion.p className="eyebrow hero__eyebrow" variants={rise} initial="hidden" animate="visible" transition={{ duration: 0.7, delay: 0.12 }}>
          <span className="eyebrow__line" />Portfolio dossier&nbsp; / &nbsp;Agent 014
        </motion.p>
        <motion.h1 id="hero-title" tabIndex={-1} variants={rise} initial="hidden" animate="visible" transition={{ duration: 0.9, delay: 0.22 }}>
          {profile.name.split(" ").map((part) => <span key={part}>{part}</span>)}
        </motion.h1>
        <motion.div className="hero__role" variants={rise} initial="hidden" animate="visible" transition={{ duration: 0.75, delay: 0.36 }}>
          <span className="hero__role-rule" />
          <p>{profile.role}<span> · </span>{profile.tagline}</p>
        </motion.div>
        <motion.div className="hero__actions" variants={rise} initial="hidden" animate="visible" transition={{ duration: 0.7, delay: 0.5 }}>
          <Button href="#missions">Explore Missions</Button>
          <Button variant="text" href="#briefing">Contact</Button>
        </motion.div>
      </div>

      <div className="hero__seal" aria-label="Agent number 014">
        <span className="hero__seal-ring">FIELD OPERATIVE</span>
        <span className="hero__seal-number">014</span>
        <span className="hero__seal-country">IND / CBE</span>
      </div>
      <ScrollIndicator />
      <div className="hero__bottomline" aria-hidden="true">
        <span>Full stack / AI &amp; machine learning</span>
        <span>Classified · Public release approved</span>
      </div>
    </section>
  );
}
