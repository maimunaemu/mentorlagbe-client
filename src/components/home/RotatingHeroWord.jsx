"use client";

import { useEffect, useState } from "react";

const words = ["Mathematics", "Physics", "Programming", "IELTS", "Chemistry"];

export function RotatingHeroWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return undefined;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), 2500);
    return () => window.clearInterval(timer);
  }, []);

  return <span className="hero-word-slot" aria-hidden="true"><span className="hero-word" key={words[index]}>{words[index]}</span></span>;
}
