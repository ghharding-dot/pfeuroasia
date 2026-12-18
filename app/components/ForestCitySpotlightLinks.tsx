"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "../HomePhase2.module.css";

export function ForestCitySpotlightLinks({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < .35) continue;
        entry.target.setAttribute("data-spotlight-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: .35 });

    for (const item of list.children) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return <ul className={styles.spotlightLinks} ref={ref}>{children}</ul>;
}
