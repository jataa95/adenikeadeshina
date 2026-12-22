"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import hopeFace from "@/images/hope-face.jpg";
import withinFace from "@/images/within-face.jpg";

/** Two painted arches facing each other. The window light on the wall follows the pointer, or the scroll on touch. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hover = matchMedia("(hover: hover)").matches;
    let frame = 0;
    const set = (v: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => el.style.setProperty("--sun", v.toFixed(3)));
    };
    const onPointer = (e: PointerEvent) => set((e.clientX / innerWidth) * 2 - 1);
    const onScroll = () => set(Math.min(scrollY / innerHeight, 1) * 2);
    if (hover) el.addEventListener("pointermove", onPointer);
    else addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onPointer);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero__light" aria-hidden="true" />
      <div className="hero__floor" aria-hidden="true"><i /></div>
      <a className="arch arch--l" href="#the-light-within">
        <Image src={withinFace} alt="The Light Within, detail: a woman in violet lifts her face to the right" sizes="(max-width: 900px) 46vw, 27vw" preload placeholder="blur" quality={85} />
      </a>
      <div className="hero__text">
        <h1>Adenike Adeshina</h1>
        <p>Paintings of people stepping out into the light, and of the history they carry.</p>
        <a className="btn" href="#works">See the paintings</a>
      </div>
      <a className="arch arch--r" href="#hope-for-light">
        <Image src={hopeFace} alt="Hope for Light, detail: a woman in yellow lifts her face to the left" sizes="(max-width: 900px) 46vw, 27vw" preload placeholder="blur" quality={85} />
      </a>
    </section>
  );
}
