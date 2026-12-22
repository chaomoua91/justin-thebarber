"use client";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";

const sections = [
  ["work", "Cuts"],
  ["change", "Before & after"],
  ["reviews", "Reviews"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState(0);
  const progress = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!);
    function update() {
      const line = window.innerHeight * 0.52;
      const points = targets.map((el) => el.getBoundingClientRect().top);
      const current = Math.max(
        0,
        points.findLastIndex((y) => y <= line),
      );
      setActive(current);
      setCompact(window.scrollY > 120);
      const start = points[0];
      const ratio = Math.max(
        0,
        Math.min(1, (line - start) / (points[points.length - 1] - start)),
      );
      progress.current?.style.setProperty("--progress", String(ratio));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const links = sections.map(([id, title], i) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={active === i ? "location" : undefined}
      onClick={() => setOpen(false)}
    >
      {title}
    </a>
  ));
  return (
    <>
      <header
        className={compact ? "compact" : ""}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <Image src="/mouacutz.svg" width={42} height={42} alt="" />
          MouaCutz
        </a>
        <nav className="wide">{links}</nav>
        <div className="tools">
          <a href="https://ig.me/m/mouacutz" className="pill">
            Message Justin ↗
          </a>
          <button
            ref={toggle}
            className="menu"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>
        {open && (
          <>
            <button
              className="backdrop"
              aria-label="Dismiss menu"
              onClick={() => setOpen(false)}
            />
            <nav className="dropdown">{links}</nav>
          </>
        )}
      </header>
      <nav
        ref={progress}
        aria-label="Page progress"
        className={"dock " + (compact ? "visible" : "")}
        inert={!compact}
      >
        {links}
      </nav>
    </>
  );
}
