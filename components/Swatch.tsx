"use client";

import { useState, type ReactNode } from "react";

// Fabric swatch with a magnifier: the zoom follows the pointer on desktop,
// toggles on tap, and centres on keyboard focus.
export default function Swatch({ children, label }: { children: ReactNode; label: string }) {
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  return (
    <div
      className="swatch relative aspect-square cursor-zoom-in overflow-hidden bg-sand"
      data-zoom={zoom ? "1" : "0"}
      style={{ ["--zx" as string]: `${pos.x}%`, ["--zy" as string]: `${pos.y}%` }}
      tabIndex={0}
      role="img"
      aria-label={`${label} swatch. Hover, tap or press Enter to zoom.`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setZoom(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setZoom(false)}
      onClick={(e) => {
        if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return;
        setPos({ x: 50, y: 50 });
        setZoom((z) => !z);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setPos({ x: 50, y: 50 });
          setZoom((z) => !z);
        }
        if (e.key === "Escape") setZoom(false);
      }}
      onBlur={() => setZoom(false)}
    >
      {children}
    </div>
  );
}
