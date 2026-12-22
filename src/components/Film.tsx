type Props = { src: string; poster: string; width: number; height: number; label: string };

export function Film({ src, poster, width, height, label }: Props) {
  return (
    <figure className="film">
      <video src={src} poster={poster} width={width} height={height} controls playsInline preload="none" aria-label={label} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}
