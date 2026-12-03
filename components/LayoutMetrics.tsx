"use client";

import { useEffect } from "react";

export default function LayoutMetrics() {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>(".site-header");
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!header || !footer) return;

    const update = () => {
      const headerHeight = Math.round(header.getBoundingClientRect().height);
      const footerHeight = Math.round(footer.getBoundingClientRect().height);
      root.style.setProperty("--header-h", `${headerHeight}px`);
      root.style.setProperty("--header-offset", `${headerHeight}px`);
      root.style.setProperty("--footer-h", `${footerHeight}px`);
    };

    const observer = new ResizeObserver(update);
    observer.observe(header);
    observer.observe(footer);
    update();
    return () => observer.disconnect();
  }, []);

  return null;
}
