import { Enquire } from "@/components/Enquire";
import { Film } from "@/components/Film";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Room } from "@/components/Room";
import { site, works } from "@/content/site";

export default function Home() {
  const [hope, within, rest, portrait] = works;

  return (
    <>
      <a className="skip" href="#works">Skip to the paintings</a>
      <Nav />
      <main>
        <Hero />
        <div id="works">
          <Room work={hope} />
          <Room work={within} flip />
          <Room work={rest} wide />
          <section className="history" aria-labelledby="history-title">
            <div className="wrap history__grid">
              <div>
                <h2 id="history-title">Keep African history alive</h2>
                <blockquote>
                  <p>Do you know that 3 to 4 people were forced to sleep in a space that couldn’t fit a student bed?</p>
                  <p>80% of people that visit the Freedom Park still don’t know about the History.</p>
                  <p>Now that you’ve seen this, tell your colleagues, friends and family.</p>
                </blockquote>
                <p className="history__by">{site.name}, posted with The Weight of Rest</p>
              </div>
              <Film
                src="/video/freedom-park.mp4"
                poster="/video/freedom-park.jpg"
                width={720}
                height={504}
                label="Film shared by the artist"
              />
            </div>
          </section>
          <Room work={portrait}>
            <Film
              src="/video/portrait-in-the-room.mp4"
              poster="/video/portrait-in-the-room.jpg"
              width={720}
              height={960}
              label="The portrait on its easel, in conversation"
            />
          </Room>
        </div>
        <Enquire />
      </main>
      <footer className="footer">
        <div className="wrap footer__row">
          <p>© {new Date().getFullYear()} {site.name}. All works and images © the artist.</p>
          <p>
            Site by <a href="https://ojdzn.vercel.app">oj.dzn</a>
          </p>
        </div>
      </footer>
    </>
  );
}
