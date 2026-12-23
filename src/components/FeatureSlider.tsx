"use client";

import { useEffect, useRef, useState } from "react";
import { features } from "@/config/content";
import { Art } from "./Art";

export function FeatureSlider() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false, p: 0 });

  useEffect(() => {
    const el = track.current!;
    const read = () => {
      const max = el.scrollWidth - el.clientWidth;
      setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4, p: max > 0 ? el.scrollLeft / max : 0 });
    };
    read();
    // Load every card picture as the section comes near, so none appear late while sliding.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
      near.disconnect();
    }, { rootMargin: "400px" });
    near.observe(el);
    el.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => { near.disconnect(); el.removeEventListener("scroll", read); window.removeEventListener("resize", read); };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current!;
    const card = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
    const count = Math.max(1, Math.floor((el.clientWidth * 0.8) / card));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * card * count, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="wrap features-head">
        <h2 data-reveal>Everything your hospital runs on, in one place.</h2>
        <div className="slider-buttons">
          {/* aria-disabled keeps keyboard focus on the button at either end */}
          <button type="button" aria-label="Previous features" aria-disabled={edge.start} onClick={() => move(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="More features" aria-disabled={edge.end} onClick={() => move(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
      <ul className="slider" ref={track} tabIndex={0} aria-label="Features, scroll sideways for more">
        {features.map((f, i) => (
          <li key={f.title} className={`feature feature-${i % 3}`}>
            <div className="feature-art">
              <Art name={f.art} alt="" sizes="14rem" float />
            </div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
      <div className="wrap" aria-hidden="true">
        <div className="slider-bar"><span style={{ transform: `translateX(${edge.p * 300}%)` }} /></div>
      </div>
    </>
  );
}
