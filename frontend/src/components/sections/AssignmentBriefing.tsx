"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { socialLinks } from "@/data/socialLinks";
import { SectionAtmosphere } from "@/components/effects/SectionAtmosphere";

export function AssignmentBriefing() {
  const [prepared, setPrepared] = useState(false);
  const reduceMotion = useReducedMotion();
  function prepareBriefing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
  }

  return (
    <section id="briefing" className="section briefing-section cinematic-section" aria-labelledby="briefing-title">
      <SectionAtmosphere variant="briefing" />
      <div className="section-container briefing-container">
        <SectionTitle eyebrow="Your move" title="Assignment Briefing" number="05" titleId="briefing-title" />
        <div className="briefing-grid">
          <div className="briefing-copy">
            <p className="briefing-copy__lead">Have an idea worth building?</p>
            <p>Share a few details or reach me directly. The secure message interface is a visual preview and is not connected to a delivery service yet.</p>
            <a className="button button--primary" href={`mailto:${profile.email}?subject=Assignment%20Briefing`}><span>Contact by email</span><span className="button__arrow" aria-hidden="true">↗</span></a>
            <form className="briefing-form" onSubmit={prepareBriefing}>
              <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              <label>Subject<input name="subject" placeholder="Mission subject" required /></label>
              <label>Message<textarea name="message" rows={4} placeholder="A short briefing..." required /></label>
              <button className="briefing-submit" type="submit">Prepare transmission <span aria-hidden="true">↗</span></button>
              <motion.p className="briefing-form__notice" role="status" initial={false} animate={{ opacity: prepared ? 1 : 0, y: prepared ? 0 : 6 }} transition={{ duration: reduceMotion ? 0.01 : 0.25 }}>
                Preview only — this form is awaiting integration. Please use the direct email link.
              </motion.p>
            </form>
          </div>
          <div className="briefing-contact">
            <div className="briefing-contact__row"><span>Secure line</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
            <div className="briefing-contact__row"><span>Coordinates</span><span>{profile.location}</span></div>
            <div className="briefing-contact__row"><span>Elsewhere</span><span className="briefing-socials">{socialLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</span></div>
          </div>
        </div>
        <div className="briefing-signoff"><span>End of transmission</span><span className="briefing-signoff__rule" /><span>014 / CBE</span></div>
      </div>
    </section>
  );
}
