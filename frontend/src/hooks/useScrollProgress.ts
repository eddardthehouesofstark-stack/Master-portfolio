"use client";

import { useScroll } from "framer-motion";

export function useScrollProgress() {
  return useScroll({ offset: ["start start", "end end"] }).scrollYProgress;
}
