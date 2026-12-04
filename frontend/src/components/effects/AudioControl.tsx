"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function AudioControl() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => () => { void contextRef.current?.close(); }, []);
  useEffect(() => {
    const playCue = () => {
      const context = contextRef.current;
      if (!enabled || !context || context.state !== "running") return;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(660, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(330, context.currentTime + 0.28);
      gain.gain.setValueAtTime(0.035, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.3);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.31);
    };
    window.addEventListener("014-transition-cue", playCue);
    return () => window.removeEventListener("014-transition-cue", playCue);
  }, [enabled]);

  async function toggleAudio() {
    const next = !enabled;
    if (next) {
      const AudioContextClass = window.AudioContext;
      if (!AudioContextClass) return;
      const context = contextRef.current ?? new AudioContextClass();
      contextRef.current = context;
      await context.resume();
      if (!gainRef.current) {
        const gain = context.createGain();
        gain.gain.value = 0;
        gain.connect(context.destination);
        for (const [frequency, detune] of [[55, -4], [82.4, 3]] as const) {
          const oscillator = context.createOscillator();
          oscillator.type = "sine";
          oscillator.frequency.value = frequency;
          oscillator.detune.value = detune;
          oscillator.connect(gain);
          oscillator.start();
        }
        gainRef.current = gain;
      }
      gainRef.current.gain.setTargetAtTime(0.025, context.currentTime, 0.8);
    } else if (contextRef.current && gainRef.current) {
      gainRef.current.gain.setTargetAtTime(0, contextRef.current.currentTime, 0.18);
    }
    setEnabled(next);
  }

  return <button className="audio-control" type="button" onClick={() => void toggleAudio()} aria-pressed={enabled} aria-label={enabled ? "Mute ambient sound" : "Enable ambient sound"}>{enabled ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />} Sound {enabled ? "on" : "off"}</button>;
}
