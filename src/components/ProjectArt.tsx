"use client";

import { useEffect, useState } from "react";

export function ProjectArt({ slug, playing = false }: { slug: string; playing?: boolean }) {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const sync = () => setAllowed(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const src = "/media/projects/" + slug;
  return <div className="project-art" aria-hidden="true">
    <img src={src + ".svg"} alt="" loading="lazy" width="640" height="400" />
    {playing && allowed && <video muted autoPlay loop playsInline preload="none" disablePictureInPicture src={src + ".mp4"} />}
  </div>;
}
