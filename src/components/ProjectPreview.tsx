"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function ProjectPreview({ slug, alt }: { slug: string; alt: string }) {
  const figure = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!media.matches);
    sync();
    media.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 });
    if (figure.current) observer.observe(figure.current);
    const visibility = () => {
      if (document.hidden) setVisible(false);
      else if (figure.current) {
        const rect = figure.current.getBoundingClientRect();
        setVisible(rect.bottom > 0 && rect.top < innerHeight);
      }
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  const playing = enabled && !failed;
  const source = "/media/projects/" + slug;
  return <figure ref={figure} className="reader-figure project-preview">
    <img src={source + ".svg"} alt={alt} width="1600" height="1000" />
    {playing && visible && <video src={source + ".mp4"} muted autoPlay loop playsInline preload="none"
      disablePictureInPicture aria-hidden="true" onError={() => setFailed(true)} />}
    <button type="button" className="preview-toggle" aria-label={playing ? "Pause project animation" : "Play project animation"}
      onClick={() => { setFailed(false); setEnabled(!playing); }}>
      {playing ? <Pause size={15} /> : <Play size={15} />}
    </button>
  </figure>;
}
