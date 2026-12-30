"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cuts, photo } from "./cuts";
import { MESSAGE } from "./links";
import Viewer from "./viewer";

type Choice = { now: number; before: number | null; x: number; y: number };

export default function Picker() {
  const section = useRef<HTMLElement>(null);
  const [choice, setChoice] = useState<Choice>({
    now: 0,
    before: null,
    x: 0,
    y: 0,
  });
  const [near, setNear] = useState(false);
  const [warm, setWarm] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(new Set());
  const [open, setOpen] = useState(false);
  const cut = cuts[choice.now];

  // Photos load as they are needed, starting just before the list appears.
  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "50% 0px" },
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  // The photo on screen stays there until its replacement has arrived.
  const previous = (c: Choice) => (loaded.has(c.now) ? c.now : c.before);
  const markLoaded = (i: number) => setLoaded((done) => new Set(done).add(i));

  function pick(now: number, target: HTMLElement, x: number, y: number) {
    if (now === choice.now || !section.current) return;
    const name = target.getBoundingClientRect();
    const area = section.current.getBoundingClientRect();
    // Keyboard clicks report 0,0, so open from the name itself.
    setChoice({
      now,
      before: previous(choice),
      x: (x || name.left + name.width / 2) - area.left,
      y: (y || name.top + name.height / 2) - area.top,
    });
  }
  function step(direction: number) {
    setChoice((c) => ({
      ...c,
      now: (c.now + direction + cuts.length) % cuts.length,
      before: previous(c),
    }));
  }
  function layer(i: number) {
    const ready = loaded.has(choice.now);
    if (i === choice.now && ready)
      return choice.before === null ? "on" : "on open";
    if (i === choice.before) return ready ? "was" : "on";
    return "";
  }

  return (
    <section
      id="cuts"
      ref={section}
      aria-labelledby="cuts-title"
      style={
        {
          "--x": `${choice.x}px`,
          "--y": `${choice.y}px`,
        } as React.CSSProperties
      }
    >
      {cuts.map(
        ({ file, alt }, i) =>
          near &&
          [choice.now, choice.before, warm].includes(i) && (
            <div
              className={`look ${layer(i)}`}
              key={file}
              aria-hidden={i !== choice.now}
            >
              <Image
                src={photo(file)}
                alt={alt}
                fill
                sizes="(max-width: 820px) 66vw, 60vw"
                loading="eager"
                onLoad={() => markLoaded(i)}
                onError={() => markLoaded(i)}
              />
            </div>
          ),
      )}
      <div className="ask">
        <h2 id="cuts-title">Which cut do you want?</h2>
        <div className="names">
          {cuts.map(({ file, name }, i) => (
            <button
              key={file}
              aria-pressed={i === choice.now}
              onPointerEnter={() => setWarm(i)}
              onFocus={() => setWarm(i)}
              onClick={(e) => pick(i, e.currentTarget, e.clientX, e.clientY)}
            >
              {name}
            </button>
          ))}
        </div>
        <p role="status">{cut.alt}.</p>
        <div className="actions">
          <a className="pill" href={MESSAGE}>
            Message Justin
          </a>
          <button className="plain" onClick={() => setOpen(true)}>
            See the full photo
          </button>
        </div>
      </div>
      <Viewer
        label="Haircut photos"
        open={open}
        onClose={() => setOpen(false)}
        onStep={step}
      >
        <div className="frame">
          <Image
            key={cut.file}
            src={photo(cut.file)}
            alt={cut.alt}
            fill
            sizes="90vw"
          />
        </div>
        <div className="controls">
          <button onClick={() => step(-1)}>Previous</button>
          <span aria-live="polite">
            {cut.name}, {choice.now + 1} of {cuts.length}
          </span>
          <button onClick={() => step(1)}>Next</button>
        </div>
      </Viewer>
    </section>
  );
}
