"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { works } from "@/content/site";
import { Facts } from "./Facts";

type Point = { x: number; y: number };

/** Every painting whole, on one lit wall. Opening one shows all its views, with zoom. */
export function Wall() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [w, setW] = useState(0);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<Point | null>(null);
  const work = works[w];
  const view = work.views[index];
  const count = work.views.length;

  const open = (i: number) => {
    setW(i);
    setIndex(0);
    setZoom(null);
    dialog.current?.showModal();
  };
  const step = (by: number) => {
    setZoom(null);
    setIndex((i) => (i + by + count) % count);
  };
  const point = (e: React.MouseEvent): Point => {
    // Keyboard "clicks" carry no position, so zoom to the centre.
    if (e.type === "click" && e.detail === 0) return { x: 50, y: 50 };
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };

  return (
    <section className="wall" id="works" data-tone="day" aria-labelledby="wall-title">
      <h2 id="wall-title">In full light</h2>
      <ul className="wall__row">
        {works.map((item, i) => {
          const { image, alt } = item.views[0];
          return (
            <li key={item.id} style={{ "--ratio": image.width / image.height } as React.CSSProperties}>
              <button onClick={() => open(i)} aria-label={`Look closer at ${item.title}`}>
                <Image src={image} alt={alt} placeholder="blur" sizes="(max-width: 860px) 90vw, 32vw" />
              </button>
              <h3>{item.title}</h3>
              <Facts work={item} />
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={`${work.title}, enlarged`}
        onKeyDown={(e) => {
          if (count > 1 && e.key === "ArrowRight") step(1);
          if (count > 1 && e.key === "ArrowLeft") step(-1);
        }}
      >
        <button
          className="viewer__stage"
          aria-label={zoom ? "Zoom out" : "Zoom in"}
          aria-pressed={!!zoom}
          onClick={(e) => setZoom(zoom ? null : point(e))}
          onMouseMove={(e) => zoom && setZoom(point(e))}
        >
          <Image
            key={view.caption}
            src={view.image}
            alt={view.alt}
            placeholder="blur"
            sizes="100vw"
            style={zoom ? { transform: "scale(2.4)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          />
        </button>
        <div className="viewer__bar">
          <p aria-live="polite">{view.caption}</p>
          {count > 1 && (
            <>
              <button onClick={() => step(-1)}>Previous</button>
              <button onClick={() => step(1)}>Next</button>
            </>
          )}
          <button onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </section>
  );
}
