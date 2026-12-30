import Image from "next/image";
import Change from "./change";
import { INSTAGRAM, MESSAGE } from "./links";
import Navigation from "./navigation";
import Picker from "./picker";
import Wall from "./wall";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="top">
        <section className="opening">
          <Wall />
          <div className="intro">
            <h1>Justin cuts hair in Sun Prairie.</h1>
            <p>Find a cut you like, then message him for a time.</p>
            <div className="actions">
              <a className="pill" href={MESSAGE}>
                Message Justin
              </a>
              <a className="plain" href="#cuts">
                Pick a cut
              </a>
            </div>
          </div>
        </section>
        <Picker />
        <Change />
        <section id="reviews" aria-labelledby="reviews-title">
          <div>
            <h2 id="reviews-title">How’s the cut?</h2>
            <p>
              Been in my chair? Tell me what you liked or what you’d want
              different next time.
            </p>
            <a className="pill" href={MESSAGE}>
              Send a review
            </a>
          </div>
          <a
            className="post"
            href="/ant-yang-review.png"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/ant-yang-review.png"
              alt="Ant Yang’s post, labeled AI content, with his mirror selfie and review: Shoutout to Justin Moua for a haircut. Definitely looking slimmer with it. Hit him up! Results may vary(only to the body)."
              width={591}
              height={936}
              sizes="(max-width: 820px) 80vw, 460px"
            />
            <span>View full size</span>
          </a>
        </section>
        <section id="about" aria-labelledby="about-title">
          <div className="portrait">
            <Image
              src="/justin.webp"
              alt="Justin Moua smiling in front of a canyon"
              fill
              sizes="(max-width: 820px) 100vw, 60vw"
            />
          </div>
          <div className="hello">
            <h2 id="about-title">Hey, I’m Justin.</h2>
            <p>
              I’m a Hmong barber in Sun Prairie, Wisconsin. If you’ve got a
              photo of a cut you like, send it my way. Tell me what you’d keep
              and what you’d change.
            </p>
            <a className="plain" href={INSTAGRAM}>
              @mouacutz on Instagram
            </a>
          </div>
        </section>
        <section id="contact" aria-labelledby="contact-title">
          <div className="invite">
            <h2 id="contact-title">Ready for a cut?</h2>
            <p>
              Message me on Instagram with the cut you want and a day that works
              for you. I’ll send you pricing and available times.
            </p>
            <a className="pill" href={MESSAGE}>
              Message Justin
            </a>
          </div>
        </section>
      </main>
      <footer>
        <span>MouaCutz, Sun Prairie, WI</span>
        <a href={INSTAGRAM}>Instagram</a>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
