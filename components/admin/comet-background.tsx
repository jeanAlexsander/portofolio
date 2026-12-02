"use client";

import type { CSSProperties } from "react";

/**
 * Komet dengan posisi, delay, dan durasi tetap (bukan acak) supaya hasil
 * render server dan klien selalu sama.
 *
 * Kecepatan dan arah diatur lewat CSS (`@keyframes comet-fall` di
 * `app/globals.css`) dan otomatis nonaktif saat `prefers-reduced-motion`.
 */
const comets = [
  { left: "8%", delay: "0s", duration: "7.5s", width: 120 },
  { left: "26%", delay: "2.4s", duration: "9s", width: 90 },
  { left: "44%", delay: "4.1s", duration: "8s", width: 140 },
  { left: "62%", delay: "1.2s", duration: "10s", width: 100 },
  { left: "80%", delay: "5.6s", duration: "7s", width: 130 },
  { left: "93%", delay: "3.3s", duration: "9.5s", width: 80 },
];

export function CometBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {comets.map((comet) => (
        <span
          key={comet.left}
          className="comet"
          style={
            {
              left: comet.left,
              width: `${comet.width}px`,
              animationDelay: comet.delay,
              animationDuration: comet.duration,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
