"use client";

import { useEffect, useState } from "react";
import { site, works } from "@/content/site";
import { ENQUIRE_EVENT } from "./EnquireLink";

const OTHER = "A commission or something else";

/** Enquiries go to the artist's Instagram, so the form drafts a message to paste there. */
export function Enquire() {
  const [about, setAbout] = useState(works[0].title);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    const on = (e: Event) => {
      setAbout((e as CustomEvent<string>).detail);
      setStatus("idle");
    };
    addEventListener(ENQUIRE_EVENT, on);
    return () => removeEventListener(ENQUIRE_EVENT, on);
  }, []);

  const subject = about === OTHER ? "I’d like to talk about a commission or project." : `I’m interested in ${about}.`;
  const message = [`Hello Adenike,`, subject, note.trim(), name.trim() && `From ${name.trim()}`].filter(Boolean).join("\n\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };
  const edit = (set: (v: string) => void) => (e: { target: { value: string } }) => {
    set(e.target.value);
    setStatus("idle");
  };

  return (
    <section className="enquire" id="enquire" data-tone="day" aria-labelledby="enquire-title">
      <div className="enquire__grid">
        <div>
          <h2 id="enquire-title">Ask about a painting</h2>
          <p>Enquiries are answered on Instagram. Write your message here, copy it, then paste it into a direct message.</p>
          <p><a href={site.instagram.url}>{site.instagram.handle}</a></p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); copy(); }}>
          <label>
            I’m asking about
            <select value={about} onChange={edit(setAbout)}>
              {works.map((w) => <option key={w.id}>{w.title}</option>)}
              <option>{OTHER}</option>
            </select>
          </label>
          <label>
            Your name
            <input value={name} onChange={edit(setName)} autoComplete="name" />
          </label>
          <label>
            Anything to add
            <textarea rows={3} value={note} onChange={edit(setNote)} />
          </label>
          <div className="enquire__draft" aria-label="Your message">{message}</div>
          <div className="enquire__actions">
            <button className="btn" type="submit">{status === "copied" ? "Message copied" : "Copy message"}</button>
            <a className="btn btn--line" href={site.instagram.message} target="_blank" rel="noreferrer">Open Instagram</a>
          </div>
          <p role="status">
            {status === "copied" && "Copied. Open Instagram and paste it into the chat."}
            {status === "failed" && "Your browser blocked copying. Select the message above and copy it by hand."}
          </p>
        </form>
      </div>
    </section>
  );
}
