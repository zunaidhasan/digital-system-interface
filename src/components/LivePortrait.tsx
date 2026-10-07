"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Drop the transparent WebM in here when the motion asset is ready —
 * e.g. "/portrait/portrait_idle.webm". The poster underneath is the
 * mandatory fallback: the site looks complete without any video.
 */
const PORTRAIT_VIDEO_SRC = "";

/**
 * The single human element of the interface. No player chrome, no box:
 * the figure sits directly on the page grid with a systems status label.
 */
export default function LivePortrait() {
  const [videoReady, setVideoReady] = useState(false);
  const reduced = usePrefersReducedMotion();

  const showVideo = Boolean(PORTRAIT_VIDEO_SRC) && !reduced && videoReady;

  return (
    <figure className="m-0 w-full">
      <div className="relative mx-auto w-full max-w-[520px]">
        <Image
          src="/portrait/portrait-poster.svg"
          alt="Live editorial portrait of Zunaid Hasan, AI Engineer"
          width={640}
          height={860}
          priority
          unoptimized
          className={cn(
            "h-auto w-full transition-opacity duration-500",
            showVideo ? "opacity-0" : "portrait-breathe",
          )}
        />

        {PORTRAIT_VIDEO_SRC && !reduced ? (
          <video
            src={PORTRAIT_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoReady(false)}
            aria-hidden
            tabIndex={-1}
            className={cn(
              "absolute inset-0 h-full w-full object-contain transition-opacity duration-500",
              showVideo ? "opacity-100" : "opacity-0",
            )}
          />
        ) : null}
      </div>

      <figcaption className="mx-auto mt-3 flex w-full max-w-[520px] items-center justify-between border-t border-black pt-2">
        <span className="label">LIVE_PORTRAIT / ZH/001</span>
        <span className="label">
          STATUS: ACTIVE <span aria-hidden>●</span>
        </span>
      </figcaption>
    </figure>
  );
}
