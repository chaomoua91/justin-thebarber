"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Viewer from "./viewer";

const HALF = 50;
// How far a finger moves sideways before it counts as a drag, in pixels.
const SLOP = 8;
const SIZES = "(max-width: 820px) 80vw, 50vh";

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export default function Change() {
  const section = useRef<HTMLElement>(null);
  const manual = useRef(false);
  const start = useRef<{ x: number; y: number } | null>(null);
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
      // Too short to pin: follow the photo up the screen instead.
      const done =
        travel > 0
          ? -box.top / travel
          : 1 - (box.top + box.height / 2) / window.innerHeight;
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

  // A plain range input jumps when a thumb scrolls past it, so the photo
  // takes drags itself and the input serves keyboards and screen readers.
  function drag(e: React.MouseEvent<HTMLDivElement>) {
    const photo = e.currentTarget;
    const box = photo.getBoundingClientRect();
    const tilt = (parseFloat(getComputedStyle(photo).rotate) * Math.PI) / 180;
    const x = e.clientX - (box.left + box.width / 2);
    const y = e.clientY - (box.top + box.height / 2);
    const along = x * Math.cos(tilt) + y * Math.sin(tilt);
    set(Math.round(clamp((along / photo.offsetWidth) * 100 + HALF)), false);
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
        <div
          className={glide ? "compare glide" : "compare"}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const mouse = e.pointerType === "mouse";
            start.current = mouse ? null : { x: e.clientX, y: e.clientY };
            if (mouse) drag(e);
          }}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            if (start.current) {
              const across = Math.abs(e.clientX - start.current.x);
              const down = Math.abs(e.clientY - start.current.y);
              if (across < SLOP || across < down) return;
              start.current = null;
            }
            drag(e);
          }}
          onClick={drag}
        >
          <Image
            src="/after.jpg"
            fill
            sizes={SIZES}
            alt="Finished buzz cut"
            draggable={false}
          />
          <Image
            className="top"
            src="/before.jpg"
            fill
            sizes={SIZES}
            alt="Longer fringe before the cut"
            draggable={false}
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
