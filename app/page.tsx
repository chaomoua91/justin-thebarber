import Image from "next/image";
import Portfolio from "./portfolio";
import Navigation from "./navigation";

const instagram = "https://www.instagram.com/mouacutz/";
const message = "https://ig.me/m/mouacutz";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="top">
        <section className="hero">
          <h1>
            <span>Justin Moua.</span> <span>Barber in Sun Prairie.</span>
          </h1>
          <div className="buttons">
            <a className="pill" href={message}>
              Message Justin ↗
            </a>
            <a className="pill light" href="#work">
              See the cuts ↓
            </a>
          </div>
        </section>
        <Portfolio />
        <section id="reviews" className="panel" aria-labelledby="reviews-title">
          <div>
            <p className="label">Client reviews</p>
            <h2 id="reviews-title">How’s the cut?</h2>
            <p>
              Been in my chair? Tell me what you liked or what you’d want
              different next time.
            </p>
            <a className="pill" href={message}>
              Send a review ↗
            </a>
          </div>
          <a
            className="portrait review-post"
            href="/ant-yang-review.png"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/ant-yang-review.png"
              alt="Ant Yang’s post, labeled AI content, with his mirror selfie and review: Shoutout to Justin Moua for a haircut. Definitely looking slimmer with it. Hit him up! Results may vary(only to the body)."
              width={591}
              height={936}
              unoptimized
            />
            <span>View full size ↗</span>
          </a>
        </section>
        <section id="about" className="panel">
          <div className="portrait">
            <Image
              src="/justin.webp"
              alt="Justin Moua smiling in front of a canyon"
              width={960}
              height={1200}
              sizes="(max-width: 700px) 80vw, 36vw"
            />
            <Image
              src="/mouacutz.svg"
              width={88}
              height={88}
              alt=""
              className="stamp"
            />
          </div>
          <div>
            <p className="label">Meet your barber</p>
            <h2>Hey, I’m Justin.</h2>
            <p>
              I’m a Hmong barber in Sun Prairie, Wisconsin. If you’ve got a
              photo of a cut you like, send it my way. Tell me what you’d keep
              and what you’d change.
            </p>
            <a href={instagram} className="pill light">
              @mouacutz ↗
            </a>
          </div>
        </section>
        <section id="contact">
          <h2>Ready for a cut?</h2>
          <p>
            Message me on Instagram with the cut you want and a day that works
            for you. I’ll send you pricing and available times.
          </p>
          <a className="pill" href={message}>
            Message Justin ↗
          </a>
        </section>
      </main>
      <footer>
        <a href="#top" className="brand">
          <Image src="/mouacutz.svg" width={40} height={40} alt="" />
          MouaCutz
        </a>
        <span>Sun Prairie, WI</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
