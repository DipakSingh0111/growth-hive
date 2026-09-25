"use client";

import { useEffect } from "react";

export default function ScrollToTop() {
  useEffect(() => {
    // Smooth scroll to top whenever this component mounts
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return null;
}
