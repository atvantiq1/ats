"use client";

import { useEffect } from "react";

const SELECTOR = "main section, main [data-reveal-item]";
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const STAGGER_MS = 70;

/**
 * Gently fades sections and cards in as they approach the viewport.
 *
 * It uses the Web Animations API, so it never changes element attributes that React
 * renders (which would break hydration). Elements are animated just before they come
 * into view, and anything already on screen is left alone.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          const element = entry.target as HTMLElement;
          const isItem = element.hasAttribute("data-reveal-item");
          const index = isItem && element.parentElement ? Array.from(element.parentElement.children).indexOf(element) % 6 : 0;
          element.animate(
            [
              { opacity: 0, transform: "translateY(22px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 750, delay: index * STAGGER_MS, easing: EASE, fill: "backwards" },
          );
        }
      },
      // Fire slightly before the element enters, so its first visible frame is already animated.
      { rootMargin: "0px 0px 12% 0px" },
    );

    const watch = () => {
      document.querySelectorAll(SELECTOR).forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        observer.observe(element);
      });
    };

    watch();
    const mutations = new MutationObserver(watch);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
