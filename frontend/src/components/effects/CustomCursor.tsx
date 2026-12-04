"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (event: PointerEvent) => { setPosition({ x: event.clientX, y: event.clientY }); setActive(true); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduceMotion]);

  if (reduceMotion) return null;
  return <span className={`custom-cursor${active ? " is-active" : ""}`} style={{ left: position.x, top: position.y }} aria-hidden="true" />;
}
