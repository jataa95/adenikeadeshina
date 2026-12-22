type Props = { text: string; by: string };

/** A line of the artist's writing that lights up word by word. */
export function Words({ text, by }: Props) {
  const words = text.split(" ");
  return (
    <section className="words" data-scene data-tone="night">
      <blockquote className="words__pin" style={{ "--n": words.length } as React.CSSProperties}>
        <p>
          {words.map((w, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>{w} </span>
          ))}
        </p>
        <footer>{by}</footer>
      </blockquote>
    </section>
  );
}
