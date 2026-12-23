"use client";

import { useEffect } from "react";

/**
 * One small script for all scroll effects.
 * Content is only hidden for the entrance effect after this script has started
 * and only when it is still below the screen, so nothing can stay invisible.
 */
export function Motion() {
  useEffect(() => {
    // The banner is on screen now, so lay out the rest of the page (see globals.css).
    // Real heights replace the estimates, so a link such as /#faq is lined up again.
    document.documentElement.classList.add("is-ready");
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    // Fonts can still change the height above it, so keep it lined up for a
    // moment, or until the visitor starts to move the page.
    const heights = new ResizeObserver(() => target.scrollIntoView({ behavior: "instant" }));
    const inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
    const stop = () => {
      heights.disconnect();
      clearTimeout(timer);
      inputs.forEach((name) => window.removeEventListener(name, stop));
    };
    const timer = setTimeout(stop, 3000);
    heights.observe(document.body);
    inputs.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    return stop;
  }, []);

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
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
