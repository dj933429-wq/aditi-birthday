"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function MotionBootstrap() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    let animationFrame = 0;

    animationFrame = window.requestAnimationFrame(() => {
      const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

      if (!("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.classList.add("is-revealed"));
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer?.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: "0px 0px -14% 0px",
          threshold: 0.08
        }
      );

      revealItems.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.92) {
          item.classList.add("is-revealed");
          return;
        }

        observer?.observe(item);
      });
    });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
