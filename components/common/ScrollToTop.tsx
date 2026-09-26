"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function scrollToTopNow() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function ScrollToTop() {
  const pathname = usePathname();

  // Disable browser restoring previous scroll position
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    scrollToTopNow();

    // Next.js may restore scroll after paint — force top again
    const raf1 = requestAnimationFrame(() => {
      scrollToTopNow();
      requestAnimationFrame(scrollToTopNow);
    });

    const t0 = window.setTimeout(scrollToTopNow, 0);
    const t1 = window.setTimeout(scrollToTopNow, 50);
    const t2 = window.setTimeout(scrollToTopNow, 120);
    const t3 = window.setTimeout(scrollToTopNow, 300);

    return () => {
      cancelAnimationFrame(raf1);
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [pathname]);

  return null;
}
