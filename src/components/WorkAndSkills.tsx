"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Layers3 } from "lucide-react";
import { profile, type PortfolioProject } from "../data/profile";
import { ProjectArt } from "./ProjectArt";


const groups: Record<string, string> = {
  "baremetal-llm": "Model research", "language-systems": "Model research",
  "decodoc": "Applications", "podcastgen-agent": "Applications",
};

export function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Model research", "Applications"];
  const visible = profile.projects.filter(p => filter === "All" || groups[p.slug] === filter);
  return <section className="wrap section" id="work" aria-labelledby="work-heading">
    <div className="section-head"><div><h2 id="work-heading">Projects<span className="accent">.</span></h2></div>
      <div className="filters" aria-label="Filter selected work">{categories.map(c =>
        <button type="button" key={c} className={c === filter ? "active" : ""} aria-pressed={c === filter} onClick={() => setFilter(c)}>{c}</button>
      )}</div>
    </div>
    <span className="sr-only" aria-live="polite">{visible.length} projects shown</span>
    <div className={"project-grid grid" + (filter === "All" ? " full-archive" : "")}>{visible.map(p =>
      <ProjectCard key={p.slug} project={p} />
    )}</div>
  </section>;
}

function ProjectCard({ project: p }: { project: PortfolioProject }) {
  const [playing, setPlaying] = useState(false);
  return <article className="card project-card"
    onPointerMove={e => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    }}
    onPointerEnter={e => e.pointerType === "mouse" && setPlaying(true)} onPointerLeave={() => setPlaying(false)}>
    <a className="project-link" href={"/projects/" + p.slug + "/"}
      onFocus={() => setPlaying(true)} onBlur={() => setPlaying(false)}>
      <ProjectArt slug={p.slug} playing={playing} />
      <div className="project-copy"><span className="eyebrow">{p.category}</span><div className="project-title"><h3>{p.displayTitle}</h3></div>
        <p>{p.description}</p><div className="tags">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <span className="read-case">Read case study <ArrowUpRight size={15} /></span>
      </div>
    </a>
  </article>;
}

export function Skills() {
  return <section className="wrap section" id="skills" aria-labelledby="skills-heading">
    <div className="section-head"><div><h2 id="skills-heading">Technical skills<span className="accent">.</span></h2></div></div>
    <div className="skills-grid">{profile.skills.map(group =>
      <article className="skill-group" key={group.label}><h3>{group.label}</h3>
        <div className="tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
      </article>
    )}<article className="skill-group credentials"><h3><Layers3 size={16} /> Certifications</h3>
      <ul>{profile.certifications.map(c => <li key={c}><ArrowDownRight size={12} />{c}</li>)}</ul></article></div>
  </section>;
}
