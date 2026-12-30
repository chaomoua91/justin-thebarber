"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Viewer from "./viewer";

const HALF = 50;
const SIZES = "(max-width: 820px) 80vw, 50vh";

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export default function Change() {
  const section = useRef<HTMLElement>(null);
  const manual = useRef(false);
  const [before, setBefore] = useState(100);
  const [glide, setGlide] = useState(false);
  const [open, setOpen] = useState(false);

  // Scrolling cuts the hair until the visitor takes over.
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function follow() {
      if (manual.current || !section.current) return;
      if (reduced.matches) return setBefore(HALF);
      const box = section.current.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      const done = travel > 0 ? -box.top / travel : 0;
      // Hold each photo for a moment before and after the seam moves.
      setBefore(Math.round(clamp(100 - (done - 0.15) * 160)));
    }
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    reduced.addEventListener("change", follow);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
      reduced.removeEventListener("change", follow);
    };
  }, []);

  function set(value: number, smooth: boolean) {
    manual.current = true;
    setGlide(smooth);
    setBefore(value);
  }

  return (
    <section id="change" ref={section} aria-labelledby="change-title">
      <div className="hold">
        <div className="words">
          <h2 id="change-title">
            From a long fringe to a buzz cut. Drag the photo to compare.
          </h2>
          <div className="giant">
            <button
              aria-pressed={before >= HALF}
              onClick={() => set(100, true)}
            >
              Before
            </button>
            <button aria-pressed={before < HALF} onClick={() => set(0, true)}>
              After
            </button>
          </div>
          <button className="plain" onClick={() => setOpen(true)}>
            Watch the video
          </button>
        </div>
        <div className={glide ? "compare glide" : "compare"}>
          <Image src="/after.jpg" fill sizes={SIZES} alt="Finished buzz cut" />
          <Image
            className="top"
            src="/before.jpg"
            fill
            sizes={SIZES}
            alt="Longer fringe before the cut"
            style={{ clipPath: `inset(0 ${100 - before}% 0 0)` }}
          />
          <div
            className="seam"
            hidden={before === 0 || before === 100}
            style={{ transform: `translateX(${before}%)` }}
          />
          <input
            type="range"
            aria-label="How much of the before photo shows"
            aria-valuetext={`${before}% before`}
            value={before}
            onChange={(e) => set(Number(e.target.value), false)}
          />
        </div>
      </div>
      <Viewer label="Buzz cut video" open={open} onClose={() => setOpen(false)}>
        <video
          src="/change.mp4"
          controls
          muted
          playsInline
          autoPlay
          aria-label="Before and after a buzz cut"
        />
      </Viewer>
    </section>
  );
}
