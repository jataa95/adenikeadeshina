import Image from "next/image";
import hopeFace from "@/images/hope-face.webp";

/** One lit arch in a dark room. Scrolling opens it until the painting fills the screen. */
export function Opening() {
  return (
    <section className="opening" id="top" data-scene data-tone="night">
      <div className="opening__pin">
        <div className="opening__arch">
          <Image src={hopeFace} alt="Detail of Hope for Light: a woman in yellow, eyes closed, lifts her face to the sky" sizes="100vw" preload placeholder="blur" />
        </div>
        <h1>
          <span>Adenike</span> <span>Adeshina</span>
        </h1>
        <p className="opening__hint">Paintings. Scroll to step into the light.</p>
        <p className="opening__label">Hope for Light, detail</p>
      </div>
    </section>
  );
}
