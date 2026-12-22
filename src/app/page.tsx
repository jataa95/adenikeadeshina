import Image from "next/image";
import { Enquire } from "@/components/Enquire";
import { EnquireLink } from "@/components/EnquireLink";
import { Film } from "@/components/Film";
import { Opening } from "@/components/Opening";
import { Rest } from "@/components/Rest";
import { ScrollScenes } from "@/components/ScrollScenes";
import { Tour } from "@/components/Tour";
import { Wall } from "@/components/Wall";
import { Words } from "@/components/Words";
import { site, works } from "@/content/site";

export default function Home() {
  const [hope, within, rest, portrait] = works;
  const whole = portrait.views[0];

  return (
    <>
      <a className="skip" href="#works">Skip to the paintings</a>
      <header className="nav">
        <a href="#top">{site.name}</a>
        <nav aria-label="Main">
          <a href="#works">Paintings</a>
          <a href="#enquire">Enquire</a>
        </nav>
      </header>
      <main>
        <Opening />
        <Words
          text="Most people hid themselves but at a point in time, some of them stood up for themselves and stepped out into the light."
          by="Adenike Adeshina, on the Light Series"
        />
        <Rest work={rest} />

        <section className="park" data-tone="night" aria-labelledby="park-title">
          <div>
            <h2 id="park-title">What is now Freedom Park</h2>
            <blockquote>
              <p>Do you know that 3 to 4 people were forced to sleep in a space that couldn’t fit a student bed?</p>
              <p>80% of people that visit the Freedom park still don’t know about the History.</p>
            </blockquote>
            <p className="park__by">Posted by the artist. #KeepAfricanHistoryAlive</p>
          </div>
          <Film src="/video/freedom-park.mp4" poster="/video/freedom-park.jpg" width={720} height={504} label="Film shared by the artist" />
        </section>

        <Tour work={hope} tone="dusk" />
        <Tour work={within} tone="dawn" flip />

        <section className="portrait" id={portrait.id} data-tone="dawn" aria-labelledby="portrait-title">
          <Image src={whole.image} alt={whole.alt} placeholder="blur" sizes="(max-width: 860px) 100vw, 50vw" />
          <div>
            <h2 id="portrait-title">{portrait.title}</h2>
            <p>A woman in red, wearing strands of coral-coloured beads, holds a carved mask against her body and looks past the edge of the frame.</p>
            <EnquireLink title={portrait.title} />
            <Film src="/video/portrait-in-the-room.mp4" poster="/video/portrait-in-the-room.jpg" width={720} height={960} label="The portrait on its easel, in conversation" />
          </div>
        </section>

        <Wall />
        <Enquire />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {site.name}. All works and images © the artist.</p>
        <p>Site by <a href="https://ojdzn.vercel.app">oj.dzn</a></p>
      </footer>
      <ScrollScenes />
    </>
  );
}
