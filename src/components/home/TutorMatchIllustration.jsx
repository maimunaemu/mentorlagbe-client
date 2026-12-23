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
        <g className="ambient-pencil"><path d="M70 111 108 73l13 13-38 38-18 5 5-18Z" fill="#FCD34D" stroke="#F5D0FE" strokeWidth="2" /><path d="m108 73 8-8 13 13-8 8" fill="#F0ABFC" /><path className="pencil-squiggle" d="M54 142c12-12 20 12 32 0s20 12 32 0" stroke="#F0ABFC" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 5" /></g>
        <g className="ambient-books"><path d="M62 380h92v12H62z" fill="#7C3AED" /><path d="M70 365h84v14H70z" fill="#EC4899" /><path d="M78 351h72v13H78z" fill="#A78BFA" /><path d="M111 337c0-10 13-10 13 0v14h-13v-14Z" fill="#F5D0FE" /><path d="M107 337h21" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" /><path className="steam" d="M114 328c-5-8 6-10 1-18M122 328c-5-8 6-10 1-18" stroke="#F5D0FE" strokeWidth="2" strokeLinecap="round" /></g>
        <g className="ambient-plane"><path d="m455 105-52 18 21 7 9 20 22-45Z" fill="#F0ABFC" stroke="#F5D0FE" strokeWidth="2" /><path d="m424 130 31-25" stroke="#6D28D9" strokeWidth="2" /><path className="plane-curve" d="M420 154c30 20 45 29 66 55" stroke="#C4B5FD" strokeWidth="2" strokeDasharray="4 7" strokeLinecap="round" /></g>
        <g className="ambient-bulb"><path d="M474 242c0-13-10-23-23-23s-23 10-23 23c0 8 4 14 10 18v9h26v-9c6-4 10-10 10-18Z" fill="#FCD34D" opacity=".9" /><path d="M442 275h18M445 281h12" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" /><path d="M451 211v-8M432 218l-6-6M470 218l6-6" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" /></g>
        <g className="ambient-globe"><circle cx="87" cy="259" r="25" fill="#4C1D95" stroke="#C4B5FD" strokeWidth="2" /><path d="M62 259h50M87 234c-12 12-12 38 0 50M87 234c12 12 12 38 0 50M68 245c12 6 26 6 38 0M68 273c12-6 26-6 38 0" stroke="#F0ABFC" strokeWidth="1.5" opacity=".8" /></g>
        <g className="ambient-stars" fill="#FDE68A"><circle cx="172" cy="78" r="2" /><circle cx="194" cy="112" r="3" /><circle cx="405" cy="282" r="2" /><circle cx="143" cy="210" r="2" /><path d="m468 320 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" /></g>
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
