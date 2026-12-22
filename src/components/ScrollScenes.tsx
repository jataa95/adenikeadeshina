"use client";

import { useEffect } from "react";

/**
 * Drives the page from the scroll position:
 * [data-scene] gets --p, 0 to 1 across its pinned length
 * [data-tour] shows the view that matches the step being read
 * [data-tone] sets how light the room is
 */
export function ScrollScenes() {
  useEffect(() => {
    const root = document.documentElement;
    const all = (s: string, el: ParentNode = document) => [...el.querySelectorAll<HTMLElement>(s)];
    const scenes = all("[data-scene]");
    const tones = all("[data-tone]").filter((el) => el !== root);
    const tours = all("[data-tour]").map((el) => ({ views: all("[data-view]", el), steps: all("[data-step]", el) }));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = innerHeight;
      // On small screens the painting sits above the text, so change it as the words appear.
      const line = vh * (innerWidth <= 860 ? 0.86 : 0.62);
      for (const el of scenes) {
        const r = el.getBoundingClientRect();
        if (r.top > vh || r.bottom < 0) continue;
        el.style.setProperty("--p", Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh))).toFixed(4));
      }
      for (const { views, steps } of tours) {
        let active = 0;
        steps.forEach((s, i) => { if (s.getBoundingClientRect().top < line) active = i; });
        views.forEach((v, i) => v.classList.toggle("is-on", i === active));
      }
      let tone = "night";
      for (const el of tones) if (el.getBoundingClientRect().top < vh * 0.5) tone = el.dataset.tone ?? tone;
      if (root.dataset.tone !== tone) root.dataset.tone = tone;
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };

    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  return null;
}
