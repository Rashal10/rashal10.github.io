import { ArrowRight, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "../data/profile";
import { GitHubIcon } from "./Icons";

export function ProjectEntry({ project }: { project: PortfolioProject }) {
  const code = project.sourceHref ?? project.href;
  const demo = project.sourceHref ? project.href : undefined;
  return <article className="card project">
    <p className="eyebrow">{project.category}</p>
    <h3><a href={`/projects/${project.slug}/`}>{project.title}</a></h3>
    <p>{project.description}</p>
    {project.figure && <figure>
      <img src={project.figure.src} alt={project.figure.alt} loading="lazy" />
      <figcaption>{project.figure.caption}</figcaption>
    </figure>}
    <div className="card-links">
      {code && <a href={code} target="_blank" rel="noreferrer"><GitHubIcon size={14} /> Code</a>}
      {demo && <a href={demo} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Demo</a>}
      <a className="more" href={`/projects/${project.slug}/`}>Read more <ArrowRight size={14} /></a>
    </div>
  </article>;
}
