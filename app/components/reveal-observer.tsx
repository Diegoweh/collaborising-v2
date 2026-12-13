"use client";

import { useEffect } from "react";

const SELECTOR =
  "[data-reveal]:not(.is-visible), [data-reveal-group]:not(.is-visible)";

/**
 * Adds `.is-visible` to `[data-reveal]` / `[data-reveal-group]` elements the
 * first time they scroll into view. The animation itself lives in globals.css.
 * A MutationObserver picks up elements from client-side navigations.
 */
export function RevealObserver() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document
        .querySelectorAll(SELECTOR)
        .forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = () =>
      document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
