"use client";

export const ENQUIRE_EVENT = "enquire-about";

/** Jumps to the form with this painting already chosen. */
export function EnquireLink({ title }: { title: string }) {
  return (
    <a className="link" href="#enquire" onClick={() => dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: title }))}>
      Enquire about this painting
    </a>
  );
}
