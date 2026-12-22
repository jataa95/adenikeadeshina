import { site } from "@/content/site";

export function Nav() {
  return (
    <header className="nav">
      <a className="nav__name" href="#top">{site.name}</a>
      <nav aria-label="Main">
        <a href="#works">Paintings</a>
        <a className="nav__cta" href="#enquire">Enquire</a>
      </nav>
    </header>
  );
}
