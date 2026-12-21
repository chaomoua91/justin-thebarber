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
