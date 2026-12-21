"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const cuts = [
  ["crop", "Straight fringe with a fade"],
  ["blend", "Close-up of a blended fade"],
  ["curls", "Curls with tapered sides"],
  ["flow", "Longer hair with a tapered neckline"],
  ["buzz", "Close buzz cut"],
  ["texture", "Textured top with short sides"],
  ["fringe", "Textured fringe and taper"],
  ["part", "Side part with a fade"],
  ["back", "Taper viewed from behind"],
  ["taper", "Short textured crop"],
  ["wave", "Wavy top with a clean side part"],
  ["short", "Short cut with faded sides"],
] as const;

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(0);
  const strip = useRef<HTMLDivElement>(null);
  const comparison = useRef<HTMLDivElement>(null);
  const manual = useRef(false);
  const [split, setSplit] = useState(50);

  useEffect(() => {
    const rail = strip.current;
    if (rail && window.innerWidth <= 700) {
      rail.scrollLeft =
        (rail.firstElementChild!.clientWidth * 3 - rail.clientWidth) / 2;
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function reveal() {
      if (manual.current || !comparison.current) return;
      const box = comparison.current.getBoundingClientRect();
      const center = (box.top + box.height / 2) / window.innerHeight;
      setSplit(
        reduced.matches
          ? 50
          : Math.round(Math.min(94, Math.max(6, (center - 0.24) * 160))),
      );
    }
    reveal();
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", reveal);
    reduced.addEventListener("change", reveal);
    return () => {
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("resize", reveal);
      reduced.removeEventListener("change", reveal);
    };
  }, []);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const rail = strip.current;
    if (!rail || paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let fraction = 0;
    let resumeAt = performance.now() + 1300;
    let touching = false;
    const hold = () => {
      touching = true;
    };
    const release = () => {
      if (!touching) return;
      touching = false;
      resumeAt = performance.now() + 1200;
    };
    const wheel = (event: WheelEvent) => {
      if (event.deltaX) resumeAt = performance.now() + 1200;
    };
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(rail);
    function tick(now: number) {
      if (!rail) return;
      const elapsed = Math.min(50, now - last);
      last = now;
      if (
        !touching &&
        now > resumeAt &&
        !dialog.current?.open &&
        !rail.matches(":has(:focus-visible)")
      ) {
        // Retain subpixel travel on browsers that round scrollLeft.
        fraction += elapsed * (rail.clientWidth < 701 ? 0.026 : 0.045);
        const distance = Math.floor(fraction);
        fraction -= distance;
        const period = rail.scrollWidth / 2;
        rail.scrollLeft = (rail.scrollLeft + distance) % period;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    rail.addEventListener("pointerdown", hold);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    rail.addEventListener("wheel", wheel, { passive: true });
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      rail.removeEventListener("pointerdown", hold);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      rail.removeEventListener("wheel", wheel);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);

  function move(direction: number) {
    const rail = strip.current;
    if (!rail) return;
    setPaused(true);
    const width = rail.firstElementChild!.getBoundingClientRect().width;
    const period = width * cuts.length;
    const next = rail.scrollLeft + direction * width;
    const end = rail.scrollWidth - rail.clientWidth;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rail.scrollLeft = next < -1 ? end : next > end + 1 ? 0 : next;
      return;
    }
    const wrap = next < 0 ? period : next > end ? -period : 0;
    if (wrap) rail.scrollLeft += wrap;
    rail.scrollTo({
      left: Math.max(0, Math.min(end, next + wrap)),
      behavior: "smooth",
    });
  }
  function show(i: number | null) {
    setIndex(i);
    dialog.current?.showModal();
  }
  function step(direction: number) {
    if (index !== null)
      setIndex((index + direction + cuts.length) % cuts.length);
  }
  return (
    <>
      <section id="work" aria-label="Selected haircuts">
        <div className="strip" ref={strip}>
          {[...cuts, ...cuts].map(([name, alt], i) => (
            <button
              key={i}
              tabIndex={i < cuts.length ? 0 : -1}
              aria-hidden={i >= cuts.length}
              onClick={() => show(i % cuts.length)}
              aria-label={"Enlarge " + alt}
            >
              <Image
                src={"/cuts/" + name + ".webp"}
                fill
                sizes="(max-width: 700px) 69vw, 34vw"
                alt={alt}
                loading={i < 5 ? "eager" : "lazy"}
              />
            </button>
          ))}
        </div>
        <div className="actions">
          <button onClick={() => show(0)} className="more-cuts">
            More cuts <span>↗</span>
          </button>
          <button
            className="motion"
            aria-label={(paused ? "Play" : "Pause") + " carousel"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? "▶" : "Ⅱ"}
          </button>
          <button
            className="step"
            aria-label="Previous cut"
            onClick={() => move(-1)}
          >
            ←
          </button>
          <button
            className="step"
            aria-label="Next cut"
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
      </section>
      <section id="change" className="panel">
        <div>
          <p className="label">Before &amp; after</p>
          <h2>Going short.</h2>
          <p>
            From a long fringe to a buzz cut. Slide across to see how the shape
            changes.
          </p>
          <button className="pill" onClick={() => show(null)}>
            Watch the cut <span>▶</span>
          </button>
        </div>
        <div className="compare" ref={comparison}>
          <Image
            src="/after.jpg"
            fill
            sizes="(max-width:700px) 82vw, 33vw"
            alt="Finished buzz cut"
          />
          <Image
            src="/before.jpg"
            fill
            sizes="(max-width:700px) 82vw, 33vw"
            alt="Longer fringe before the cut"
            style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
          />
          <div className="divider" style={{ left: split + "%" }}>
            <span>↔</span>
          </div>
          <input
            type="range"
            aria-label="Before photo percentage"
            value={split}
            onFocus={() => {
              manual.current = true;
            }}
            onChange={(e) => {
              manual.current = true;
              setSplit(Number(e.target.value));
            }}
          />
        </div>
      </section>
      <dialog
        ref={dialog}
        aria-label="MouaCutz portfolio"
        onClose={() => setIndex(0)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="viewer">
          <button className="close" onClick={() => dialog.current?.close()}>
            Close ×
          </button>
          {index !== null ? (
            <>
              <div className="frame">
                <Image
                  key={index}
                  src={"/cuts/" + cuts[index][0] + ".webp"}
                  fill
                  sizes="80vw"
                  alt={cuts[index][1]}
                />
              </div>
              <div className="controls">
                <button onClick={() => step(-1)}>← Prev</button>
                <span aria-live="polite">
                  {index + 1} / {cuts.length}
                </span>
                <button onClick={() => step(1)}>Next →</button>
              </div>
            </>
          ) : (
            <video
              src="/change.mp4"
              controls
              muted
              playsInline
              autoPlay
              aria-label="Before and after a buzz cut"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
