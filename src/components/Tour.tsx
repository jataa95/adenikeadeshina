import Image from "next/image";
import { EnquireLink } from "./EnquireLink";
import { Facts } from "./Facts";
import type { Work } from "@/content/site";

type Props = { work: Work; tone: "dusk" | "dawn"; flip?: boolean };

/** The painting stays put while the reading moves; each step brings up a closer view. */
export function Tour({ work, tone, flip }: Props) {
  return (
    <section className={`tour${flip ? " tour--flip" : ""}`} id={work.id} data-tour data-tone={tone} aria-labelledby={`${work.id}-title`}>
      <div className="tour__stage">
        {work.views.map((v, i) => (
          <div key={v.caption} data-view className={`${i === 0 ? "tour__whole is-on" : "tour__close"}`}>
            <Image src={v.image} alt={v.alt} fill placeholder="blur" sizes="(max-width: 860px) 100vw, 58vw" />
          </div>
        ))}
      </div>
      <div className="tour__steps">
        {work.views.map((v, i) => (
          <div key={v.caption} className="tour__step" data-step>
            {i === 0 ? (
              <>
                <h2 id={`${work.id}-title`}>{work.title}</h2>
                <Facts work={work} />
              </>
            ) : (
              <>
                {v.words && <p className="tour__words">{v.words}</p>}
                <p className="tour__caption">{v.caption}</p>
                {i === work.views.length - 1 && <EnquireLink title={work.title} />}
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
