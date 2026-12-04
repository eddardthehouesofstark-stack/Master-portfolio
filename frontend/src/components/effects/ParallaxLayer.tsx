"use client";

import { useRef, type ReactNode } from "react";
import { useParallax } from "@/hooks/useParallax";

type ParallaxLayerProps = {
  children: ReactNode;
  className?: string;
};

export function ParallaxLayer({ children, className = "" }: ParallaxLayerProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  useParallax(sceneRef);

  return (
    <div ref={sceneRef} className={`parallax-scene ${className}`}>
      {children}
    </div>
  );
}
