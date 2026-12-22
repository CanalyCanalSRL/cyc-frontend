"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches || !("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        const element = entry.target as HTMLElement;
        element.dataset.motion = "visible";
        observer.unobserve(element);
      }
    }, { rootMargin: "0px 0px -16px 0px" });

    for (const element of elements) {
      // Content already on screen must stay visible, including when restoring scroll position.
      if (!element.hidden && element.getBoundingClientRect().top < window.innerHeight) continue;

      element.dataset.motion = "pending";
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) delete element.dataset.motion;
    };
  }, []);

  return null;
}
