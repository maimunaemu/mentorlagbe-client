"use client";

import { useEffect, useRef } from "react";

export function TutorMatchIllustration() {
  const sceneRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const onMove = (event) => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        const bounds = scene.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
        scene.style.setProperty("--scene-x", `${x.toFixed(2)}deg`);
        scene.style.setProperty("--scene-y", `${y.toFixed(2)}deg`);
        frameRef.current = null;
      });
    };
    const reset = () => { scene.style.setProperty("--scene-x", "0deg"); scene.style.setProperty("--scene-y", "0deg"); };
    scene.addEventListener("pointermove", onMove);
    scene.addEventListener("pointerleave", reset);
    return () => { scene.removeEventListener("pointermove", onMove); scene.removeEventListener("pointerleave", reset); if (frameRef.current) cancelAnimationFrame(frameRef.current); };
  }, []);

  return (
    <div ref={sceneRef} className="book-scene relative mx-auto w-full max-w-[560px]" aria-hidden="true">
      <div className="book-glow absolute inset-[-12%] rounded-full bg-violet-500/25 blur-3xl" />
      <svg className="book-visual relative w-full overflow-visible" viewBox="0 0 560 470" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bookCover" x1="90" y1="310" x2="470" y2="410" gradientUnits="userSpaceOnUse"><stop stopColor="#6D28D9" /><stop offset=".55" stopColor="#4C1D95" /><stop offset="1" stopColor="#312E81" /></linearGradient>
          <linearGradient id="pageLeft" x1="100" y1="175" x2="278" y2="365" gradientUnits="userSpaceOnUse"><stop stopColor="#FFF7FF" /><stop offset="1" stopColor="#DDD6FE" /></linearGradient>
          <linearGradient id="pageRight" x1="278" y1="175" x2="465" y2="365" gradientUnits="userSpaceOnUse"><stop stopColor="#F5EFFF" /><stop offset="1" stopColor="#C4B5FD" /></linearGradient>
          <linearGradient id="pathGlow" x1="280" y1="300" x2="350" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#F0ABFC" /><stop offset="1" stopColor="#FCD34D" /></linearGradient>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>
        <g className="book-glow-layer"><ellipse cx="280" cy="385" rx="205" ry="38" fill="#8B5CF6" opacity=".28" filter="url(#softGlow)" /></g>
        <g className="book-path-layer"><path className="learning-path" d="M280 304C282 252 305 230 323 198C341 166 333 129 357 91" stroke="url(#pathGlow)" strokeWidth="4" strokeLinecap="round" strokeDasharray="220" /><path d="M280 304C282 252 305 230 323 198C341 166 333 129 357 91" stroke="#F0ABFC" strokeWidth="10" strokeLinecap="round" opacity=".18" filter="url(#softGlow)" /></g>
        <g className="book-symbols" fill="#F5D0FE" fontFamily="Georgia, serif" fontWeight="700"><text className="book-symbol symbol-one" x="302" y="252" fontSize="25">π</text><text className="book-symbol symbol-two" x="326" y="211" fontSize="20">⚛</text><text className="book-symbol symbol-three" x="343" y="174" fontSize="16">&lt;/&gt;</text><text className="book-symbol symbol-four" x="333" y="137" fontSize="18">⚗</text><text className="book-symbol symbol-five" x="348" y="111" fontSize="16">Aa</text><text className="book-symbol symbol-six" x="362" y="76" fontSize="21">☼</text></g>
        <g className="book-cap-layer"><path d="m357 63 48 15-48 15-48-15 48-15Z" fill="#FCD34D" /><path d="M324 80v20c18 14 48 14 66 0V80" fill="#A78BFA" stroke="#F5D0FE" strokeWidth="2" /><path d="M405 78v45" stroke="#FCD34D" strokeWidth="3" /><circle cx="405" cy="126" r="4" fill="#F59E0B" /><path className="cap-sparkle" d="m433 53 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7ZM456 93l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#FDE68A" /></g>
        <g className="book-layer"><path d="M72 337c72-21 142-15 208 16 66-31 136-37 208-16l-13 55c-68-20-133-12-195 19-62-31-127-39-195-19l-13-55Z" fill="url(#bookCover)" stroke="#A78BFA" strokeWidth="2" /><path d="M78 319c73-25 140-17 202 17v40c-62-31-129-39-202-17V319Z" fill="url(#pageLeft)" stroke="#C4B5FD" strokeWidth="2" /><path d="M482 319c-73-25-140-17-202 17v40c62-31 129-39 202-17V319Z" fill="url(#pageRight)" stroke="#A78BFA" strokeWidth="2" /><path d="M280 336v40" stroke="#6D28D9" strokeWidth="3" /><g stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" opacity=".5"><path d="M112 328h82M112 340h105M112 352h68M448 328h-82M448 340H343M448 352h-68" /></g><path d="M104 313c65-23 126-15 176 13M456 313c-65-23-126-15-176 13" stroke="#FFF" strokeWidth="3" opacity=".7" /></g>
        <g className="book-sparkles" fill="#FDE68A"><circle cx="438" cy="39" r="3" /><circle cx="470" cy="69" r="2" /><circle cx="421" cy="25" r="2" /></g>
      </svg>
    </div>
  );
}
