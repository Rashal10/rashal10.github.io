"use client";

import { useEffect, useRef } from "react";
import { profile } from "../data/profile";

export function HeroName() {
  const heading = useRef<HTMLHeadingElement>(null);
  const names = profile.name.split(" ");
  const surname = names.pop();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations = Array.from(heading.current?.querySelectorAll(".name-word") ?? [], (letter, index) =>
      letter.animate(
        [{ transform: "translateY(105%) rotate(4deg)", opacity: 0 }, { transform: "translateY(0) rotate(0)", opacity: 1 }],
        { duration: 850, delay: index * 110, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }
      )
    );
    return () => animations.forEach(animation => animation.cancel());
  }, []);

  function ripple() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !window.getSelection()?.isCollapsed) return;
    heading.current?.querySelectorAll(".name-word").forEach((letter, index) => {
      letter.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-.065em)", offset: .4 }, { transform: "translateY(0)" }],
        { duration: 520, delay: index * 80, easing: "ease-in-out" }
      );
    });
  }

  return <h1 ref={heading} id="hero-heading" className="kinetic-name" aria-label={profile.name} onPointerEnter={ripple}
    onPointerDown={() => heading.current?.getAnimations({ subtree: true }).forEach(animation => animation.cancel())}>
    {[names.join(" "), surname].map((line, row) =>
      <span className="name-line" aria-hidden="true" key={row}>
        <span className="name-word">{line}{row === 1 && <i className="accent">.</i>}</span>
      </span>
    )}
  </h1>;
}
