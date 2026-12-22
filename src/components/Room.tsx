"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Work } from "@/content/site";

export const ENQUIRE_EVENT = "enquire-about";

type Props = { work: Work; flip?: boolean; wide?: boolean; children?: React.ReactNode };

export function Room({ work, flip, wide, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [main, ...details] = work.views;
  const view = work.views[index];
  const many = work.views.length > 1;

  const open = (i: number) => {
    setIndex(i);
    setZoom(null);
    dialog.current?.showModal();
  };
  const step = (by: number) => {
    setZoom(null);
    setIndex((i) => (i + by + work.views.length) % work.views.length);
  };
  const point = (e: React.MouseEvent) => {
    // Keyboard "clicks" carry no position, so zoom to the centre.
    if (e.detail === 0) return { x: 50, y: 50 };
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };

  const facts = [
    ["Medium", work.medium],
    ["Size", work.size],
    ["Year", work.year],
  ].filter(([, v]) => v);

  return (
    <section
      id={work.id}
      className={`room room--${work.room}${flip ? " room--flip" : ""}${wide ? " room--wide" : ""}`}
      aria-labelledby={`${work.id}-title`}
    >
      <div className="wrap room__grid">
        <button className="painting" onClick={() => open(0)} aria-label={`View ${work.title} larger`}>
          <Image src={main.image} alt={main.alt} placeholder="blur" quality={85} sizes={wide ? "(max-width: 1300px) 92vw, 1200px" : "(max-width: 900px) 92vw, 50vw"} />
        </button>

        <div className="room__text">
          <h2 id={`${work.id}-title`}>{work.title}</h2>
          {work.series && <p className="room__series">{work.series}</p>}
          {facts.length > 0 && (
            <dl className="facts">
              {facts.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          )}
          <div className="room__note">
            {work.pull && <p className="room__pull">“{work.pull}”</p>}
            {work.note.map((p) => <p key={p}>{p}</p>)}
            <a
              className="btn"
              href="#enquire"
              onClick={() => dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: work.title }))}
            >
              Enquire about this painting
            </a>
          </div>
          {children}
        </div>

        {details.length > 0 && (
          <ul className="details">
            {details.map((d, i) => (
              <li key={d.caption}>
                <button onClick={() => open(i + 1)} aria-label={`View close-up: ${d.caption}`}>
                  <span className="details__arch"><Image src={d.image} alt="" placeholder="blur" sizes="(max-width: 900px) 45vw, 22vw" /></span>
                  <span>{d.caption}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={`${work.title}, enlarged`}
        onKeyDown={(e) => {
          if (many && e.key === "ArrowRight") step(1);
          if (many && e.key === "ArrowLeft") step(-1);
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
            quality={85}
            sizes="(max-width: 900px) 200vw, 1440px"
            style={zoom ? { transform: "scale(2.4)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          />
        </button>
        <div className="viewer__bar">
          <p aria-live="polite">{view.caption}</p>
          {many && (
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
