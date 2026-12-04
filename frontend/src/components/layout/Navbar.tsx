"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navigation } from "@/data/nav";

export function Navbar() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            className="floating-nav"
            initial={reduceMotion ? false : { y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: -16, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <a className="nav-brand" href="#top" aria-label="Agent 014, back to top">
              <span className="nav-brand__mark">014<small>PS</small></span>
              <span className="nav-brand__rule" />
              <span className="nav-brand__name">Pragadeesh</span>
            </a>
            <nav className="nav-links" aria-label="Main navigation">
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <a className="nav-availability" href="#briefing">
              <span className="availability-dot" /> Agent 014
            </a>
            <button className="nav-replay" type="button" onClick={() => { window.dispatchEvent(new Event("014-transition-cue")); window.dispatchEvent(new Event("replay-014-intro")); }} aria-label="Replay Agent 014 opening sequence">Replay intro</button>
            <button
              type="button"
              className="nav-menu-button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.nav
                  id="mobile-navigation"
                  className="mobile-nav"
                  aria-label="Mobile navigation"
                  initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                >
                  {navigation.map((item) => (
                    <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                      {item.label}
                    </a>
                  ))}
                  <button className="mobile-nav__replay" type="button" onClick={() => { setMenuOpen(false); window.dispatchEvent(new Event("014-transition-cue")); window.dispatchEvent(new Event("replay-014-intro")); }}>Replay opening sequence <span aria-hidden="true">↗</span></button>
                </motion.nav>
              )}
            </AnimatePresence>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}
