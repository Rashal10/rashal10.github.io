import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { profile, type PortfolioProject } from "../data/profile";
import { stories, type Block } from "../data/stories";
import { GitHubIcon } from "./Icons";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

function Caption({ text }: { text?: string }) {
  return text ? <figcaption>{text}</figcaption> : null;
}

function StoryBlock({ block }: { block: Block }) {
  switch (block.kind) {
    case "p":
      return <p>{block.text}</p>;
    case "list":
      return <ul className="story-list">{block.items.map(i => <li key={i}>{i}</li>)}</ul>;
    case "table":
      return <figure className="story-table">
        <div className="table-scroll"><table>
          <thead><tr>{block.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{block.rows.map(r => <tr key={r.join("|")}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table></div>
        <Caption text={block.caption} />
      </figure>;
    case "flow":
      return <figure className={block.steps.length > 4 ? "flow vertical" : "flow"}>
        <ol>{block.steps.map((s, i) => <li key={s}><span className="flow-index">{i + 1}</span>{s}</li>)}</ol>
        <Caption text={block.caption} />
      </figure>;
    case "code":
      return <figure className="code">
        <pre><code>{block.text}</code></pre>
        <Caption text={block.caption} />
      </figure>;
  }
}

export function CaseStudy({ project }: { project: PortfolioProject }) {
  const next = profile.projects[(profile.projects.indexOf(project) + 1) % profile.projects.length];
  const code = project.sourceHref ?? project.href;
  const demo = project.sourceHref ? project.href : undefined;
  const story = stories[project.slug];
  if (!story) notFound();
  return <>
    <SiteHeader />
    <main id="main" className="container article">
      <a className="back" href="/#projects"><ArrowLeft size={15} /> All projects</a>
      <header className="article-header">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="hero-about">{project.description}</p>
        <div className="hero-actions">
          {code && <a className="button primary" href={code} target="_blank" rel="noreferrer"><GitHubIcon size={16} /> Source code</a>}
          {demo && <a className="button" href={demo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a>}
        </div>
      </header>

      <dl className="facts">{story.facts.map(f => <div key={f.label}>
        <dt>{f.label}</dt>
        <dd>{f.href ? <a href={f.href} target="_blank" rel="noreferrer">{f.value}</a> : f.value}</dd>
      </div>)}</dl>

      <section>
        <h2>Overview</h2>
        {story.overview.map(p => <p key={p}>{p}</p>)}
      </section>

      {project.figure && <figure>
        <img src={project.figure.src} alt={project.figure.alt} />
        <figcaption>{project.figure.caption}</figcaption>
      </figure>}

      {story.sections.map(s => <section key={s.heading}>
        <h2>{s.heading}</h2>
        {s.blocks.map((b, i) => <StoryBlock key={i} block={b} />)}
      </section>)}

      <a className="next-project" href={`/projects/${next.slug}/`}>
        <span className="meta">Next project</span>
        <strong>{next.title} <ArrowRight size={18} /></strong>
      </a>
    </main>
    <SiteFooter />
  </>;
}
