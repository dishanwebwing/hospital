"use client";

import { useEffect } from "react";

/**
 * One small script for all scroll effects.
 * Content is only hidden for the entrance effect after this script has started
 * and only when it is still below the screen, so nothing can stay invisible.
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveals = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const seen = new IntersectionObserver(
      (entries) => entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.remove("is-below");
        seen.unobserve(target);
      }),
      // The tall top margin also catches anything jumped over by a very fast scroll.
      { rootMargin: "100000px 0px -10% 0px" },
    );
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("is-below");
      seen.observe(el);
    });

    // Floating objects only move while they are on screen.
    const floating = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => target.classList.toggle("is-floating", isIntersecting)),
    );
    document.querySelectorAll(".float").forEach((el) => floating.observe(el));

    // --p runs from 0 to 1 as the element travels up the screen.
    const tracked = [...document.querySelectorAll<HTMLElement>("[data-progress]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      tracked.forEach((el) => {
        const { top, height } = el.getBoundingClientRect();
        const p = (vh * 0.85 - top) / (height + vh * 0.25);
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
      });
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      seen.disconnect();
      floating.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
