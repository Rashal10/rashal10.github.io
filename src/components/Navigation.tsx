"use client";

import { useEffect, useRef } from "react";
import { profile } from "../data/profile";
import { ThemeToggle } from "./ThemeToggle";

export function Navigation() {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const initials = profile.name.split(" ").map(part => part[0]).join("");

  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <div className="wrap navbar centered-navbar">
        <a className="brand" href="#top" aria-label={initials + ". Portfolio — " + profile.name + ", home"}>
          <span className="brand-mark">{initials}<i>.</i></span>
        </a>
        <div className="nav-actions">
          <ThemeToggle />
        </div>
      </div>
    </header>
  </>;
}
