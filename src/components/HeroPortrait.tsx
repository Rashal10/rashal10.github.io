"use client";

import { useState } from "react";
import { profile } from "../data/profile";

export function HeroPortrait() {
  const [hovered, setHovered] = useState(false);
  const [selected, setSelected] = useState(false);
  const inColor = hovered || selected;

  return <div className="visual-stage"><figure className="portrait-frame">
    <button type="button" className="portrait-window" aria-label={`Portrait of ${profile.name} in color`}
      aria-pressed={inColor}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={event => {
        if (event.pointerType === "mouse") { setHovered(false); setSelected(false); }
      }}
      onClick={() => setSelected(previous => !previous)}
      onBlur={() => setSelected(false)}>
      <picture>
        <source media="(max-width: 650px)" type="image/avif" srcSet="/media/portrait-compact.avif" />
        <source type="image/avif" srcSet="/media/portrait-480.avif 480w, /media/portrait-760.avif 760w" sizes="(max-width: 650px) 90vw, 460px" />
        <source type="image/webp" srcSet="/media/portrait-480.webp 480w, /media/portrait-760.webp 760w" sizes="(max-width: 650px) 90vw, 460px" />
        <img src="/media/portrait.jpg" alt={`Portrait of ${profile.name}`} width="765" height="1024" fetchPriority="high" />
      </picture>
    </button>
  </figure></div>;
}
