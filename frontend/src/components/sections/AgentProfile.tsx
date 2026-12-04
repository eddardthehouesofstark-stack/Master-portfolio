import { SectionTitle } from "@/components/ui/SectionTitle";
import { profile } from "@/data/profile";
import { SectionAtmosphere } from "@/components/effects/SectionAtmosphere";

export function AgentProfile() {
  return (
    <section id="profile" className="section profile-section cinematic-section" aria-labelledby="profile-title">
      <SectionAtmosphere variant="profile" />
      <div className="section-container">
        <SectionTitle eyebrow="Personal file" title="Agent Profile" number="01" titleId="profile-title" />
        <div className="profile-grid">
          <div className="profile-lead">
            <p className="profile-lead__quote">Pixel-perfect.<br />Motion-driven.<br />Impact-focused.</p>
            <span className="profile-signature">Pragadeesh / 014</span>
          </div>
          <div className="profile-copy">
            <p className="profile-copy__intro">Agent Profile / Personal dossier</p>
            <p>{profile.about}</p>
            <dl className="profile-facts">
              <div><dt>Education</dt><dd>{profile.education}</dd></div>
              <div><dt>Coordinates</dt><dd>{profile.location}</dd></div>
              <div><dt>Focus</dt><dd>Full stack development · AI/ML</dd></div>
            </dl>
            <details className="profile-journey">
              <summary>Open field notes <span aria-hidden="true">＋</span></summary>
              <p>Currently pursuing a B.Tech in Information Technology. This portfolio records a growing practice across full stack development, AI/ML, and immersive web experiences.</p>
            </details>
          </div>
        </div>
        <div className="profile-stamp" aria-hidden="true"><span>Field operative</span><strong>014</strong></div>
      </div>
    </section>
  );
}
