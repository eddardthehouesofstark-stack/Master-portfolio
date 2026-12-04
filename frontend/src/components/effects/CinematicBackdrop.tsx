import type { CSSProperties } from "react";

const dust = [
  [8, 22, 2, 19, 1, 18], [19, 73, 1, 24, 8, -12], [32, 44, 1, 21, 4, 14],
  [41, 15, 2, 28, 12, -16], [54, 82, 1, 23, 3, 11], [67, 36, 2, 26, 15, -18],
  [78, 61, 1, 20, 7, 12], [91, 27, 2, 25, 10, -14], [13, 52, 1, 29, 6, 10],
  [84, 88, 1, 22, 14, -11], [59, 9, 1, 27, 2, 16], [27, 91, 2, 24, 11, -12],
];

export function CinematicBackdrop() {
  return (
    <div className="cinematic-backdrop" aria-hidden="true">
      <span className="cinematic-backdrop__base" />
      <span className="cinematic-backdrop__image" />
      <span className="cinematic-backdrop__scene cinematic-backdrop__scene--city" />
      <span className="cinematic-backdrop__scene cinematic-backdrop__scene--intel" />
      <span className="cinematic-backdrop__scene cinematic-backdrop__scene--hud" />
      <span className="cinematic-backdrop__scene cinematic-backdrop__scene--archive" />
      <span className="cinematic-backdrop__light cinematic-backdrop__light--one" />
      <span className="cinematic-backdrop__light cinematic-backdrop__light--two" />
      <span className="cinematic-backdrop__smoke cinematic-backdrop__smoke--one" />
      <span className="cinematic-backdrop__smoke cinematic-backdrop__smoke--two" />
      <span className="cinematic-backdrop__streak cinematic-backdrop__streak--one" />
      <span className="cinematic-backdrop__streak cinematic-backdrop__streak--two" />
      {dust.map(([left, top, size, duration, delay, drift], index) => (
        <span
          className="cinematic-backdrop__dust"
          key={index}
          style={{
            left: `${left}%`, top: `${top}%`, width: size, height: size,
            animationDuration: `${duration}s`, animationDelay: `-${delay}s`,
            "--dust-drift": `${drift}px`,
          } as CSSProperties}
        />
      ))}
      <span className="cinematic-backdrop__grain" />
    </div>
  );
}
