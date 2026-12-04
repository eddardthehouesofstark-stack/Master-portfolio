const particles = [
  [8, 21, 2, 0], [19, 73, 1, 1.2], [32, 44, 1, 2.4], [41, 15, 2, 0.7],
  [54, 82, 1, 1.8], [67, 36, 2, 2.9], [78, 61, 1, 0.4], [91, 27, 2, 1.5],
  [13, 52, 1, 2.1], [84, 88, 1, 0.9], [59, 9, 1, 2.6], [27, 91, 2, 1.1],
];

export function SmokeOverlay() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <span className="atmosphere__smoke atmosphere__smoke--one" />
      <span className="atmosphere__smoke atmosphere__smoke--two" />
      <span className="atmosphere__glow atmosphere__glow--one" />
      <span className="atmosphere__glow atmosphere__glow--two" />
      {particles.map(([left, top, size, delay], index) => (
        <span
          key={index}
          className="atmosphere__particle"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}
