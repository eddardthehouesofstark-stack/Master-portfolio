import { capabilities } from "@/data/skills";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionAtmosphere } from "@/components/effects/SectionAtmosphere";

export function GadgetLoadout() {
  return (
    <section id="loadout" className="section loadout-section cinematic-section" aria-labelledby="loadout-title">
      <SectionAtmosphere variant="loadout" />
      <div className="section-container">
        <SectionTitle
          eyebrow="Tools & capabilities"
          title="Gadget Loadout"
          titleId="loadout-title"
          description="A considered set of tools for making ambitious ideas work in the real world."
          number="03"
        />
        <div className="loadout-layout">
          <div className="loadout-intro">
            <span className="loadout-intro__seal" aria-hidden="true">M<br />I<br />6</span>
            <p>A working inventory of technologies and tools used across the field.</p>
            <a href="#briefing" className="text-link">Discuss a collaboration <span aria-hidden="true">↗</span></a>
          </div>
          <div className="capability-list">
            {capabilities.map((capability) => (
              <article className="capability" key={capability.index}>
                <div className="capability__topline">
                  <span className="capability__index">{capability.index}</span>
                  <h3>{capability.name}</h3>
                  <span className="capability__value" aria-hidden="true">＋</span>
                </div>
                <div className="capability__detail">
                  <ul className="capability__tools">{capability.detail.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
