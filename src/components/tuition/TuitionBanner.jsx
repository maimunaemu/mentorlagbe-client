"use client";

import Image from "next/image";
import { useState } from "react";
import { getSafeImageUrl } from "@/lib/safe-image-url";

const tones = {
  mathematics: "from-violet-700 via-indigo-700 to-fuchsia-700",
  math: "from-violet-700 via-indigo-700 to-fuchsia-700",
  physics: "from-blue-700 via-indigo-700 to-violet-700",
  programming: "from-fuchsia-700 via-violet-700 to-indigo-700",
  ielts: "from-rose-700 via-fuchsia-700 to-violet-700",
};

export function TuitionBanner({ subject, image, sizes = "100vw", className = "" }) {
  const [failed, setFailed] = useState(false);
  const imageUrl = getSafeImageUrl(image);
  const tone = tones[String(subject || "").toLowerCase()] || "from-violet-700 via-purple-700 to-fuchsia-700";

  return (
    <div className={`relative aspect-[16/7] w-full overflow-hidden bg-gradient-to-br ${tone} ${className}`}>
      {imageUrl && !failed ? (
        <Image
          src={imageUrl}
          alt={subject ? `${subject} tuition banner` : "Tuition banner"}
          fill
          sizes={sizes}
          className="object-cover"
          unoptimized
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-white">
          <div className="flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-6 py-4 backdrop-blur-sm">
            <span className="grid size-12 place-items-center rounded-xl border border-white/25 bg-white/15 text-2xl" aria-hidden="true">✦</span>
            <span className="font-heading text-xl font-bold">{subject || "MentorLagbe"}</span>
          </div>
        </div>
      )}
    </div>
  );
}
