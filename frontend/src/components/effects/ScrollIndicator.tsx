export function ScrollIndicator() {
  return (
    <a className="scroll-indicator" href="#profile" aria-label="Scroll to Agent Profile">
      <span className="scroll-indicator__label">Scroll to explore</span>
      <span className="scroll-indicator__line" aria-hidden="true" />
    </a>
  );
}
