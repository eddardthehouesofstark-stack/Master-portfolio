"use client";

import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgress() {
  const progress = useScrollProgress();
  const reduceMotion = useReducedMotion();
  const markerPosition = useTransform(progress, (value) => `${value * 100}%`);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <motion.div className="scroll-progress" style={{ scaleX: progress, transition: reduceMotion ? "none" : undefined }} />
      <motion.span className="scroll-progress__mark" style={{ left: markerPosition }}>014</motion.span>
    </div>
  );
}
