"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { operations } from "@/data/timeline";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionAtmosphere } from "@/components/effects/SectionAtmosphere";

export function OperationHistory() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="history" className="section history-section cinematic-section" aria-labelledby="history-title">
      <SectionAtmosphere variant="history" />
      <div className="section-container">
        <SectionTitle
          eyebrow="A record of service"
          title="Operation History"
          titleId="history-title"
          description="Every chapter adds a new perspective. Select an entry to open the field notes."
          number="04"
          light
        />
        <div className="timeline-layout">
          <div className="timeline-list" role="group" aria-label="Career timeline">
            {operations.map((operation, index) => (
              <button
                className={`timeline-entry${active === index ? " is-active" : ""}`}
                type="button"
                key={`${operation.year}-${operation.organization}`}
                aria-expanded={active === index}
                aria-controls="timeline-detail"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
              >
                <span className="timeline-entry__year">{operation.period || operation.year}</span>
                <span className="timeline-entry__body">
                  <strong>{operation.role}</strong>
                  <span>{operation.organization}</span>
                </span>
                <span className="timeline-entry__indicator" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <div className="timeline-detail-wrap" id="timeline-detail" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.article
                className={`timeline-detail${operations[active].image ? " timeline-detail--with-image" : ""}`}
                key={active}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="timeline-detail__content">
                  <p className="eyebrow"><span className="eyebrow__line" />Field note / {operations[active].year}{operations[active].period ? ` · ${operations[active].period}` : ""}</p>
                  <h3>{operations[active].role}</h3>
                  <p className="timeline-detail__organization">{operations[active].organization}</p>
                  <p className="timeline-detail__copy">{operations[active].detail}</p>
                  <span className="timeline-detail__status"><i />{operations[active].status}</span>
                </div>
                {operations[active].image && (
                  <img className="timeline-detail__image" src={operations[active].image} alt={operations[active].imageAlt} loading="lazy" decoding="async" />
                )}
                <span className="timeline-detail__watermark" aria-hidden="true">014</span>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
        <p className="timeline-hint"><span aria-hidden="true">↖</span> Hover, focus, or select a year to reveal details</p>
      </div>
    </section>
  );
}
