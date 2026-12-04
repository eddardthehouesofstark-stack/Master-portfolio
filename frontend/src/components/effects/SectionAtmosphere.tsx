type SectionAtmosphereProps = { variant: "profile" | "missions" | "loadout" | "history" | "briefing" };

const sceneImages: Record<SectionAtmosphereProps["variant"], string> = {
  profile: "/images/Bluish%20Tuxedo%20Gala%20Portrait(1).webp",
  missions: "/images/Teal%20Tuxedo%20and%20Shadowy%20Skull(1).webp",
  loadout: "/images/Cinematic%20Half-Face%20Portrait%20with%20Metal%20Barrel(1).webp",
  history: "/images/Cinematic%20Spy%20in%20the%20Gun%20Barrel(1).webp",
  briefing: "/images/Teal%20Tuxedo%20and%20Shadowy%20Skull(1).webp",
};

export function SectionAtmosphere({ variant }: SectionAtmosphereProps) {
  return (
    <div className={`section-atmosphere section-atmosphere--${variant}`} aria-hidden="true">
      <span className={`section-atmosphere__photo section-atmosphere__photo--${variant}`}>
        <img src={sceneImages[variant]} alt="" draggable={false} />
      </span>
      <span className="section-atmosphere__glow section-atmosphere__glow--one" />
      <span className="section-atmosphere__glow section-atmosphere__glow--two" />
      <span className="section-atmosphere__smoke" />
      <span className="section-atmosphere__streak" />
      <span className="section-atmosphere__grid" />
      <span className="section-atmosphere__particle section-atmosphere__particle--one" />
      <span className="section-atmosphere__particle section-atmosphere__particle--two" />
      <span className="section-atmosphere__particle section-atmosphere__particle--three" />
      {variant === "profile" && <span className="section-atmosphere__city" />}
      {variant === "missions" && <><span className="section-atmosphere__scan" /><span className="section-atmosphere__coordinates" /></>}
      {variant === "loadout" && <><span className="section-atmosphere__radar" /><span className="section-atmosphere__scan section-atmosphere__scan--hud" /></>}
      {variant === "history" && <span className="section-atmosphere__archive" />}
      {variant === "briefing" && <span className="section-atmosphere__signal" />}
    </div>
  );
}
