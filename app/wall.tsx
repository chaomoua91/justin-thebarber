"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photo } from "./cuts";

const CHANGE = "change";
const COLUMNS = [
  ["curls", "fringe", "taper", "wave"],
  [CHANGE, "flow", "crop", "buzz"],
  ["blend", "short", "texture", "back"],
];
// Three copies keep the column covering the screen while one scrolls away.
const COPIES = [0, 1, 2];
const QUALITY = 60;
const SIZES = "(max-width: 820px) 42vw, 33vw";

function Tile({ file, eager }: { file: string; eager: boolean }) {
  const loading = eager ? "eager" : "lazy";
  if (file !== CHANGE)
    return (
      <div className="tile">
        <Image
          src={photo(file)}
          alt=""
          fill
          sizes={SIZES}
          quality={QUALITY}
          loading={loading}
        />
      </div>
    );
  return (
    <div className="tile tall">
      <Image
        src="/after.jpg"
        alt=""
        fill
        sizes={SIZES}
        quality={QUALITY}
        loading={loading}
      />
      <Image
        className="flip"
        src="/before.jpg"
        alt=""
        fill
        sizes={SIZES}
        quality={QUALITY}
        loading={loading}
      />
    </div>
  );
}

export default function Wall() {
  const stage = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="stage"
      ref={stage}
      data-still={paused || !visible || undefined}
    >
      <div className="wall" aria-hidden="true">
        {COLUMNS.map((files, column) => (
          <div className="column" key={column}>
            {COPIES.map((copy) => (
              <div className="set" key={copy}>
                {files.map((file) => (
                  <Tile key={file} file={file} eager={copy === 0} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="shade" />
      <button className="pause" onClick={() => setPaused(!paused)}>
        {paused ? "Play photos" : "Pause photos"}
      </button>
    </div>
  );
}
