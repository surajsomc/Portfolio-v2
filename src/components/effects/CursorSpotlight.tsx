"use client";

import { useEffect } from "react";

export function CursorSpotlight() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <>
      <div className="noise-overlay" />
      <div className="dot-grid" />
      <div className="cursor-spotlight" />
    </>
  );
}
