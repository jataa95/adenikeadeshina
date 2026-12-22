import Image from "next/image";
import { EnquireLink } from "./EnquireLink";
import { Facts } from "./Facts";
import type { Work } from "@/content/site";

/** The view travels along the sleeper, from the tulips to her face, then closes in. */
export function Rest({ work }: { work: Work }) {
  const [whole, face] = work.views;
  return (
    <section className="rest" id={work.id} data-scene data-tone="night" aria-labelledby="rest-title">
      <div className="rest__pin">
        <div className="rest__pan">
          <Image src={whole.image} alt={whole.alt} placeholder="blur" sizes="140vw" />
        </div>
        <div className="rest__face">
          <Image src={face.image} alt={face.alt} fill placeholder="blur" sizes="100vw" />
        </div>
        <div className="rest__text">
          <div className="rest__line">
            <h2 id="rest-title">{work.title}</h2>
            <Facts work={work} />
          </div>
          <p className="rest__line">The woman lying down symbolizes the imprisoned people who longed for rest, for peace, and freedom.</p>
          <p className="rest__line">She wears bright yellow clothes because they still carried life and hope within them, even in difficult times.</p>
          <div className="rest__line">
            <p>The body may lie still, but the mind carries everything.</p>
            <EnquireLink title={work.title} />
          </div>
        </div>
      </div>
    </section>
  );
}
