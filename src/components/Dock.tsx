"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { FileText, House, LayoutGrid, Mail, Moon, Sun } from "lucide-react";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";

import { type Theme, currentTheme, setTheme } from "./theme";

type Point = { x: number; y: number };
type Item = { id: string; title: string; icon: ReactNode; href: string; section?: string; external?: boolean; download?: boolean; action?: (at: Point) => void };

const sections = [
  { title: "Home", id: "top", icon: <House /> },
];

export function Dock() {
  const [current, setCurrent] = useState("top");
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    setThemeState(currentTheme());
    const sync = () => setThemeState(currentTheme());
    const update = () => {
      const line = innerHeight * 0.4;
      let active = "top";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) active = s.id;
      }
      setCurrent(active);
    };
    update();
    addEventListener("theme:change", sync);
    addEventListener("scroll", update, { passive: true });
    return () => { removeEventListener("theme:change", sync); removeEventListener("scroll", update); };
  }, []);

  const nav: Item[] = sections.map(s => ({ id: s.id, title: s.title, icon: s.icon, href: "#" + s.id, section: s.id }));
  const extra: Item[] = [
    { id: "gh", title: "GitHub", icon: <GitHubIcon />, href: profile.links[0].href, external: true },
    { id: "li", title: "LinkedIn", icon: <LinkedInIcon />, href: profile.links[1].href, external: true },
    { id: "mail", title: "Mail", icon: <Mail />, href: "mailto:" + profile.email },
    { id: "cv", title: "Résumé", icon: <FileText />, href: profile.cvUrl, external: true },
    {
      id: "theme", title: theme === "dark" ? "Light mode" : "Dark mode", icon: theme === "dark" ? <Sun /> : <Moon />, href: "/",
      action: at => setTheme(theme === "dark" ? "light" : "dark"),
    },
  ];

  return <>
    <DesktopDock groups={[nav, extra]} current={current} />
    <MobileDock items={[...nav, ...extra]} current={current} />
  </>;
}

function DesktopDock({ groups, current }: { groups: Item[][]; current: string }) {
  return <nav aria-label="Quick navigation" className="dock">
    {groups.map((items, index) => <div className="dock-group" key={items[0].id}>
      {index > 0 && <span className="dock-sep" aria-hidden="true" />}
      {items.map(item => {
        const active = item.section === current;
        const content = <>
          <span className="dock-tip" aria-hidden="true">{item.title}</span>
          <span className="dock-icon">{item.icon}</span>
          {active && <span className="dock-dot" aria-hidden="true" />}
        </>;
        return item.action
          ? <button key={item.id} className="dock-item" type="button" aria-label={item.title}
              onClick={e => item.action?.({ x:e.clientX, y:e.clientY })}>{content}</button>
          : <a key={item.id} className={"dock-item" + (active ? " is-active" : "")}
              aria-current={active ? "location" : undefined} aria-label={item.title} href={item.href}
              target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined}
              download={item.download || undefined}>{content}</a>;
      })}
    </div>)}
  </nav>;
}

function MobileDock({ items, current }: { items: Item[]; current: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 821px)");
    const closeOnResize = () => { if (desktop.matches) dialog.current?.close(); };
    desktop.addEventListener("change", closeOnResize);
    return () => desktop.removeEventListener("change", closeOnResize);
  }, []);
  return <div className="mdock">
    <button type="button" className="menu-trigger" aria-expanded={open} aria-haspopup="dialog"
      onClick={() => { dialog.current?.showModal(); setOpen(true); }}><LayoutGrid size={17} /> Menu</button>
    <dialog ref={dialog} className="menu-sheet" aria-labelledby="menu-heading" onClose={() => setOpen(false)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="sheet-content"><div className="sheet-heading"><h2 id="menu-heading">Navigate</h2>
        <button type="button" className="sheet-close" aria-label="Close navigation" onClick={() => dialog.current?.close()}>×</button></div>
        <nav aria-label="Quick links" className="sheet-grid">{items.map(item =>
          item.action ? <button key={item.id} type="button" onClick={e => {
            dialog.current?.close(); item.action?.({ x:e.clientX, y:e.clientY });
          }}>{item.icon}{item.title}</button> :
          <a key={item.id} href={item.href} aria-current={item.section === current ? "location" : undefined}
            target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined}
            download={item.download || undefined} onClick={() => dialog.current?.close()}>{item.icon}{item.title}</a>
        )}</nav>
      </div>
    </dialog>
  </div>;
}
