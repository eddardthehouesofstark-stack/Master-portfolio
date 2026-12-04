"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { missions } from "@/data/projects";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionAtmosphere } from "@/components/effects/SectionAtmosphere";

export function MissionFiles() {
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [helixRadius, setHelixRadius] = useState(320);
  const dragStart = useRef<{ pointerId: number; x: number } | null>(null);
  const wrapIndex = (index: number) => (index + missions.length) % missions.length;

  useEffect(() => {
    const updateRadius = () => setHelixRadius(Math.min(410, window.innerWidth * (window.innerWidth <= 720 ? 0.38 : 0.31)));
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a, button, input, textarea")) return;
    dragStart.current = { pointerId: event.pointerId, x: event.clientX };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragStart.current?.pointerId !== event.pointerId) return;
    setDragOffset(Math.max(-150, Math.min(150, event.clientX - dragStart.current.x)));
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragStart.current?.pointerId !== event.pointerId) return;
    const distance = event.clientX - dragStart.current.x;
    if (Math.abs(distance) > 48) setActiveIndex((index) => wrapIndex(index + (distance < 0 ? 1 : -1)));
    dragStart.current = null;
    setDragOffset(0);
  }

  function handlePointerCancel() {
    dragStart.current = null;
    setDragOffset(0);
  }

  return (
    <section id="missions" className="section missions-section cinematic-section" aria-labelledby="missions-title">
      <SectionAtmosphere variant="missions" />
      <div className="section-container">
        <SectionTitle
          eyebrow="Selected assignments"
          title="Mission Files"
          titleId="missions-title"
          description="Selected project files. Open a dossier for available links and notes."
          number="02"
          light
        />
        <div className="mission-carousel" role="region" aria-roledescription="carousel" aria-label="Mission files carousel">
          <div
            className="mission-carousel__viewport"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === "ArrowRight") setActiveIndex((index) => wrapIndex(index + 1));
              if (event.key === "ArrowLeft") setActiveIndex((index) => wrapIndex(index - 1));
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onLostPointerCapture={handlePointerCancel}
            onWheel={(event) => {
              if (Math.abs(event.deltaX) < Math.abs(event.deltaY) || Math.abs(event.deltaX) < 24) return;
              event.preventDefault();
              setActiveIndex((index) => wrapIndex(index + (event.deltaX > 0 ? 1 : -1)));
            }}
          >
            <div className="mission-carousel__stage">
              {missions.map((mission, index) => {
                let offset = index - activeIndex;
                if (offset > missions.length / 2) offset -= missions.length;
                if (offset < -missions.length / 2) offset += missions.length;
                const phase = offset * 1.08;
                const depth = Math.cos(phase);
                const side = Math.abs(offset);

                return (
            <motion.div
              className="mission-carousel__slide"
              key={mission.code}
              animate={{
                x: Math.sin(phase) * helixRadius + dragOffset * 0.48,
                y: Math.sin(phase) * (helixRadius < 200 ? 26 : 42),
                z: depth * 180,
                rotateY: phase * 17,
                rotateZ: Math.sin(phase) * 3,
                scale: 0.84 + ((depth + 1) / 2) * 0.16,
                opacity: side === 0 ? 1 : 0.57,
              }}
              transition={reduceMotion
                ? { duration: 0.01 }
                : { type: "spring", stiffness: 170, damping: 25, mass: 0.85 }}
              style={{ zIndex: 10 - side, transformStyle: "preserve-3d" }}
              onClick={() => setActiveIndex(index)}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${missions.length}: ${mission.title}`}
              aria-hidden={false}
            >
            <article className="mission-card">
              <div className={`mission-card__visual ${mission.className}${mission.image ? " mission-card__visual--image" : ""}`} aria-hidden="true">
                {mission.image ? (
                  <img className="mission-card__preview" src={mission.image} alt="" loading="lazy" decoding="async" draggable={false} />
                ) : (
                  <>
                    <span className="mission-card__visual-mark">{mission.mark}</span>
                    <span className="mission-card__visual-orbit" />
                    <span className="mission-card__visual-crosshair">+</span>
                    <span className="mission-card__visual-code">{mission.code}</span>
                  </>
                )}
              </div>
              <div className="mission-card__body">
                <div className="mission-card__meta"><span>{mission.code}</span><span>{mission.category}</span></div>
                <h3>{mission.title}</h3>
                <p>{mission.description}</p>
                <ul className="tag-list" aria-label="Project capabilities">
                  {mission.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="mission-card__links">
                  <a className="mission-card__link" href={mission.repository} target="_blank" rel="noreferrer">Source file <span aria-hidden="true">↗</span></a>
                  <a className="mission-card__link" href={mission.demo} target="_blank" rel="noreferrer">Live preview <span aria-hidden="true">↗</span></a>
                </div>
                <button className="mission-card__toggle" type="button" aria-expanded={expanded === mission.code} onClick={() => setExpanded(expanded === mission.code ? null : mission.code)}>
                  {expanded === mission.code ? "Close dossier" : "Open dossier"} <span aria-hidden="true">{expanded === mission.code ? "−" : "+"}</span>
                </button>
                {expanded === mission.code && <motion.div className="mission-card__details" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}><p>{mission.detail}</p><p>Preview available at the live project link above.</p></motion.div>}
              </div>
            </article>
            </motion.div>
                );
              })}
            </div>
          </div>
          <div className="mission-carousel__controls">
            <button type="button" aria-label="Previous mission" onClick={() => setActiveIndex((index) => wrapIndex(index - 1))}>←</button>
            <span aria-live="polite">{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(missions.length).padStart(2, "0")}</span>
            <button type="button" aria-label="Next mission" onClick={() => setActiveIndex((index) => wrapIndex(index + 1))}>→</button>
          </div>
        </div>
        <p className="missions-note"><span className="missions-note__star">✳</span> Additional case notes will be added as project details are confirmed.</p>
      </div>
    </section>
  );
}
