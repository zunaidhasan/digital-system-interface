"use client";

import { useState } from "react";

const barcodeStyle = (color: string) => ({
  backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 3px, transparent 3px 6px, ${color} 6px 8px, transparent 8px 13px, ${color} 13px 17px, transparent 17px 21px)`,
});

const backRows = [
  ["ROLE", "AI ENGINEER / FULL STACK"],
  ["STATUS", "ACTIVE"],
  ["SPECIALIZATION", "AI / AUTOMATION / WEB SYSTEMS"],
  ["LOCATION", "DHAKA / BD"],
] as const;

/**
 * SYS_AUTH identification card — CSS 3D flip.
 * Desktop: hover flips. Touch / keyboard: click toggles.
 */
export default function IDCard() {
  const [flipped, setFlipped] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    // Keyboard activation (detail 0) and touch devices toggle explicitly;
    // pointer hover already drives the flip on desktop.
    const keyboard = event.detail === 0;
    const touch = window.matchMedia("(hover: none)").matches;
    if (keyboard || touch) setFlipped((v) => !v);
  };

  return (
    <button
      type="button"
      aria-label="Flip identification card"
      onClick={handleClick}
      className={`id-card ${flipped ? "is-flipped" : ""} block aspect-[1.586/1] w-full max-w-[400px]`}
    >
      <div className="id-card__inner">
        {/* FRONT */}
        <div className="id-card__face system-border flex flex-col justify-between bg-white p-5 text-left">
          <div className="flex items-start justify-between">
            <span className="label font-semibold">SYS_AUTH</span>
            <span className="label opacity-60">
              <span aria-hidden>●</span> ACTIVE
            </span>
          </div>

          <div>
            <p className="text-2xl leading-none font-bold tracking-[-0.04em] md:text-3xl">
              ZUNAID HASAN
            </p>
            <p className="label mt-2 leading-relaxed opacity-70">
              AI ENGINEER
              <br />
              FULL-STACK DEVELOPER
            </p>
          </div>

          <div className="flex items-end justify-between">
            <span className="label font-semibold">ID: ZH-001</span>
            <span className="label opacity-50">VALID / BD</span>
          </div>
        </div>

        {/* BACK */}
        <div className="id-card__face id-card__face--back flex flex-col justify-between border border-black bg-black p-5 text-left text-white">
          <div className="flex items-start justify-between">
            <span className="label font-semibold">SYS_AUTH</span>
            <span className="label opacity-60">ZH-001</span>
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
            {backRows.map(([term, value]) => (
              <div key={term} className="contents">
                <dt className="label opacity-50">{term}</dt>
                <dd className="label text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-2">
            <div className="h-7 w-full" style={barcodeStyle("#ffffff")} />
            <div className="flex justify-between">
              <span className="label text-[9px] opacity-60">|||| |||</span>
              <span className="label text-[9px] opacity-60">ZH/001</span>
              <span className="label text-[9px] opacity-60">||||| ||</span>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
