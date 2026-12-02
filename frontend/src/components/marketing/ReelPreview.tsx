"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";

interface ReelPreviewProps {
  title: string;
  src: string;
  poster?: string;
}

export function ReelPreview({ title, src, poster }: ReelPreviewProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        className="aspect-[9/16] w-full rounded-[20px] bg-[#160d2d] object-cover"
        src={src}
        poster={poster}
        controls
        autoPlay
        playsInline
        aria-label={title}
      >
        Your browser does not support video playback.
      </video>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
      className="relative isolate grid aspect-[9/16] w-full cursor-pointer place-items-center overflow-hidden rounded-[20px] bg-gradient-to-br from-[#3d1a7b] to-[#170c30] px-4 text-center text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#54249d]"
    >
      {poster && (
        <Image
          src={poster}
          alt=""
          fill
          unoptimized
          loading="lazy"
          className="-z-20 object-cover"
        />
      )}
      <span className="rounded-2xl bg-[#211039]/95 px-5 py-4">
        <Play aria-hidden="true" className="mx-auto size-7" />
        <span className="mt-3 block text-sm font-semibold">{title}</span>
      </span>
    </button>
  );
}
