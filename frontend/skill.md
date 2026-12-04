# Frontend Skill

## Scope
- Build the portfolio UI with Next.js, TypeScript, Tailwind CSS, Framer Motion, and GSAP.
- Keep route composition in `src/app`, reusable presentation in `src/components`, content in `src/data`, and shared browser behavior in `src/hooks` or `src/lib`.
- Keep each cinematic section independently understandable and reusable: Hero, Agent Profile, Mission Files, Gadget Loadout, Operation History, and Assignment Briefing.
- Apply the installed `frontend-design` skill when creating or substantially reshaping UI. Treat this file as the project-specific brief; preserve its Bond-inspired direction while making original design choices.
- Apply the installed `ui-ux-pro-max` skill for design-system, UX, and Next.js stack guidance. Use its bundled search workflow when Python 3 is available; do not invent catalog results if the search cannot run.

## Practices
- Start new UI work with a short design plan covering a named color palette, type roles, layout concept, and one memorable visual idea. Review it against the brief for generic defaults before implementation.
- Prefer accessible semantic HTML, typed component props, and small focused components.
- Keep content separate from presentation when it is data driven.
- Load large imagery and video thoughtfully; provide responsive image variants and meaningful alternative text.
- Coordinate Framer Motion and GSAP so a given element has a clear animation owner.
- Use motion sparingly and with purpose; avoid repetitive reveal-on-every-section patterns. Respect reduced-motion preferences and ensure the page remains usable without animation.
- Keep keyboard focus visible, make controls usable by keyboard and touch, and ensure content reflows at narrow widths and zoom levels.
- Use concise, user-facing copy with clear action labels. Do not use decorative labels or numbers unless they communicate structure or sequence.
- Keep secrets out of client bundles and use environment variables only for appropriate configuration.
- Critique the finished UI against the brief and review a screenshot when the environment supports it.
