"use client";

import { useEffect, useRef } from "react";

export function TutorMatchIllustration() {
  const artRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const art = artRef.current;
    if (!art || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const move = (event) => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(() => {
        const rect = art.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
        art.style.setProperty("--tilt-x", `${y.toFixed(2)}deg`);
        art.style.setProperty("--tilt-y", `${x.toFixed(2)}deg`);
        frameRef.current = null;
      });
    };
    const reset = () => { art.style.setProperty("--tilt-x", "0deg"); art.style.setProperty("--tilt-y", "0deg"); };
    art.addEventListener("pointermove", move);
    art.addEventListener("pointerleave", reset);
    return () => { art.removeEventListener("pointermove", move); art.removeEventListener("pointerleave", reset); if (frameRef.current) window.cancelAnimationFrame(frameRef.current); };
  }, []);

  return (
    <div ref={artRef} className="tutor-match-art relative mx-auto w-full max-w-[560px]" aria-label="Illustration showing a student matched with a tutor">
      <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-violet-400/35 via-fuchsia-400/15 to-amber-300/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/25 bg-[#211650]/90 p-4 shadow-[0_32px_90px_rgba(5,3,22,0.42)] sm:p-6">
        <div className="flex items-center justify-between text-xs font-semibold text-violet-200"><span>Learning board</span><span className="rounded-full border border-white/15 px-2.5 py-1 text-violet-100/75">Example match</span></div>
        <div className="orbit-ring absolute left-1/2 top-1/2 size-[min(92vw,30rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fuchsia-200/10" aria-hidden="true"><span>∑</span><span>⚛</span><span>&lt;/&gt;</span><span>⌕</span><span>⚗</span><span>文</span></div>
        <div className="relative mt-5 grid min-h-[300px] items-center gap-4 sm:grid-cols-[.9fr_1.1fr] sm:gap-7">
          <div className="relative z-10 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-violet-300/20 text-xl">✦</span><span><span className="block text-sm font-bold text-white">Student goal</span><span className="text-xs text-violet-200/70">Class 10 · Mathematics</span></span></div>
            <div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full bg-fuchsia-300/15 px-2.5 py-1 text-[11px] text-fuchsia-100">Algebra</span><span className="rounded-full bg-violet-300/15 px-2.5 py-1 text-[11px] text-violet-100">Online</span></div>
            <div className="mt-5 h-1.5 rounded-full bg-white/10"><span className="block h-full w-2/3 rounded-full bg-gradient-to-r from-fuchsia-300 to-violet-300" /></div>
          </div>
          <div className="relative z-10 tutor-card-rotator h-48">
            <div className="tutor-card tutor-card-one absolute inset-0 rounded-2xl border border-white/20 bg-white/95 p-4 text-[#24164f] shadow-xl"><div className="flex items-center justify-between"><span className="grid size-10 place-items-center rounded-xl bg-violet-100 text-lg">∑</span><span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-700">Online</span></div><p className="mt-4 text-sm font-bold">Math tutor</p><div className="mt-2 flex gap-2 text-[11px] text-slate-500"><span>Class 8–10</span><span>•</span><span>$10 / month</span></div></div>
            <div className="tutor-card tutor-card-two absolute inset-0 rounded-2xl border border-white/20 bg-white/95 p-4 text-[#24164f] shadow-xl"><div className="flex items-center justify-between"><span className="grid size-10 place-items-center rounded-xl bg-fuchsia-100 text-lg">⚛</span><span className="rounded-full bg-amber-100 px-2 py-1 text-[10px] font-bold text-amber-700">Offline</span></div><p className="mt-4 text-sm font-bold">Physics tutor</p><div className="mt-2 flex gap-2 text-[11px] text-slate-500"><span>Class 9–12</span><span>•</span><span>$15 / month</span></div></div>
          </div>
          <svg className="pointer-events-none absolute inset-0 z-20 hidden sm:block" viewBox="0 0 520 300" fill="none" aria-hidden="true"><path className="match-line" d="M190 150C250 95 285 95 350 145" stroke="#f0abfc" strokeWidth="2" strokeDasharray="7 8" /><circle className="match-dot" cx="350" cy="145" r="5" fill="#fcd34d" /></svg>
          <div className="matched-badge absolute bottom-2 left-1/2 z-30 -translate-x-1/2 rounded-full border border-emerald-200/30 bg-emerald-400/15 px-3 py-2 text-xs font-bold text-emerald-100 shadow-lg backdrop-blur-sm">✓ Matched for your goals</div>
        </div>
        <div className="mt-2 flex justify-center gap-5 text-xl text-violet-200/35" aria-hidden="true"><span>△</span><span>⌘</span><span>π</span><span>✧</span></div>
      </div>
    </div>
  );
}
