"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type OpeningSequenceProps = { children: ReactNode };

export function OpeningSequence({ children }: OpeningSequenceProps) {
  const [entered, setEntered] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (entered) return;
    let portraitReady = false;
    let assetFetchReady = false;
    let minimumTimePassed = false;
    let finished = false;
    const reveal = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      setEntered(true);
      window.dispatchEvent(new Event("014-enter-site"));
    };
    const revealWhenReady = () => {
      if (portraitReady && assetFetchReady && minimumTimePassed) reveal();
    };
    const assetUrls = ["/images/agent-portrait-plate.png", "/images/agent-gun-cutout.png"];
    let readyImages = 0;
    const images = assetUrls.map((url) => {
      const image = new window.Image();
      let counted = false;
      const countImage = () => {
        if (counted) return;
        counted = true;
        readyImages += 1;
        portraitReady = readyImages === assetUrls.length;
        revealWhenReady();
      };
      image.onload = countImage;
      image.onerror = countImage;
      image.src = url;
      if (image.complete) countImage();
      return image;
    });

    const minimumTimer = window.setTimeout(() => {
      minimumTimePassed = true;
      revealWhenReady();
    }, reduceMotion ? 650 : 2200);
    const safetyTimer = window.setTimeout(reveal, reduceMotion ? 1200 : 5000);
    const controller = new AbortController();
    void Promise.all(assetUrls.map((url) => fetch(url, { signal: controller.signal }))).then(async (responses) => {
      if (responses.some((response) => !response.ok)) throw new Error("A hero image asset could not be fetched");
      const weights = responses.map((response) => Number(response.headers.get("content-length")) || 1);
      const loaded = responses.map(() => 0);
      const total = weights.reduce((sum, weight) => sum + weight, 0);
      const reportProgress = () => setProgress(Math.min(99, Math.round((loaded.reduce((sum, value) => sum + value, 0) / total) * 100)));
      await Promise.all(responses.map(async (response, index) => {
        const weight = weights[index];
        if (!response.body || weight === 1) {
          await response.blob();
          loaded[index] = weight;
          reportProgress();
          return;
        }
        const reader = response.body.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          loaded[index] = Math.min(weight, loaded[index] + value.byteLength);
          reportProgress();
        }
      }));
      assetFetchReady = true;
      setProgress(100);
      revealWhenReady();
    }).catch(() => {
      if (controller.signal.aborted) return;
      assetFetchReady = true;
      setProgress(100);
      revealWhenReady();
    });
    return () => {
      window.clearTimeout(minimumTimer);
      window.clearTimeout(safetyTimer);
      controller.abort();
      images.forEach((image) => { image.onload = null; image.onerror = null; });
    };
  }, [entered, reduceMotion]);

  const replay = useCallback(() => {
    window.dispatchEvent(new Event("014-exit-site"));
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    setProgress(0);
    setEntered(false);
  }, [reduceMotion]);

  useEffect(() => {
    window.addEventListener("replay-014-intro", replay);
    return () => window.removeEventListener("replay-014-intro", replay);
  }, [replay]);

  useEffect(() => {
    if (entered) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [entered]);

  useEffect(() => {
    if (!entered) return;
    const timer = window.setTimeout(() => {
      const skipButton = document.querySelector(".opening-screen__skip");
      if (skipButton === document.activeElement) {
        document.getElementById("hero-title")?.focus();
      }
    }, reduceMotion ? 20 : 700);
    return () => window.clearTimeout(timer);
  }, [entered, reduceMotion]);

  return (
    <div className="opening-sequence">
      <div className={`portfolio-content${entered ? " is-ready" : ""}`} inert={!entered} aria-hidden={!entered}>
        {children}
      </div>
      <AnimatePresence>
        {!entered && (
          <motion.div
            className="opening-screen"
            role="region"
            aria-label="Opening portfolio for Agent 014"
            aria-live="polite"
            initial={false}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.025, filter: reduceMotion ? "blur(0px)" : "blur(8px)" }}
            transition={{ duration: reduceMotion ? 0.01 : 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="opening-screen__backdrop" aria-hidden="true">
              <span className="opening-screen__smoke opening-screen__smoke--left" />
              <span className="opening-screen__smoke opening-screen__smoke--right" />
              <span className="opening-screen__light opening-screen__light--one" />
              <span className="opening-screen__light opening-screen__light--two" />
              <span className="opening-screen__grain" />
            </div>
            <div className="opening-screen__topline" aria-hidden="true">
              <span>Independent operative</span>
              <span>Coimbatore · Agent 014</span>
            </div>
            <div className="opening-screen__center">
              <motion.span
                className="opening-screen__halo"
                aria-hidden="true"
                initial={reduceMotion ? false : { x: "-50%", y: "-55%", opacity: 0, scale: 0.78, rotate: -18 }}
                animate={{ x: "-50%", y: "-55%", opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: reduceMotion ? 0.01 : 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.span
                className="opening-screen__number"
                initial={reduceMotion ? false : { opacity: 0, scale: 1.12, y: 18, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: reduceMotion ? 0.01 : 1.15, delay: reduceMotion ? 0 : 0.14, ease: [0.16, 1, 0.3, 1] }}
              >
                014
              </motion.span>
              <motion.p
                className="opening-screen__designation"
                initial={reduceMotion ? false : { opacity: 0, letterSpacing: ".48em" }}
                animate={{ opacity: 1, letterSpacing: ".25em" }}
                transition={{ duration: reduceMotion ? 0.01 : 0.9, delay: reduceMotion ? 0 : 0.55 }}
              >
                Full stack developer · AI/ML enthusiast
              </motion.p>
            </div>
            <div className="opening-screen__bottomline">
              <span className="opening-screen__status"><i />Classified assets initializing <b>{Math.round(progress)}%</b></span>
              <button className="opening-screen__skip" type="button" onClick={() => setEntered(true)}>
                Skip intro <span aria-hidden="true">↗</span>
              </button>
            </div>
            <motion.span
              className="opening-screen__progress"
              aria-hidden="true"
              initial={false}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.12, ease: "linear" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
