"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MESSAGE, SECTIONS } from "./links";

const SOLID_AFTER = 80;

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > SOLID_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    root.classList.add("locked");
    document.querySelector<HTMLAnchorElement>("#menu a")?.focus();
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    const wide = matchMedia("(min-width: 821px)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    return () => {
      root.classList.remove("locked");
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      className={`${solid ? "solid" : ""} ${open ? "opened" : ""}`}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <a className="brand" href="#top" onClick={() => setOpen(false)}>
        <Image src="/mouacutz.svg" width={36} height={36} alt="" />
        MouaCutz
      </a>
      <nav id="menu" aria-label="Main">
        {SECTIONS.map(([id, title]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {title}
          </a>
        ))}
      </nav>
      <a className="pill small" href={MESSAGE}>
        Message Justin
      </a>
      <button
        ref={toggle}
        className="toggle"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
    </header>
  );
}
