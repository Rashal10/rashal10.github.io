import { FileText, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { Avatar } from "../components/Avatar";
import { GitHubIcon, LinkedInIcon } from "../components/Icons";
import { ProjectEntry } from "../components/ProjectEntry";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

const github = profile.links.find(l => l.label === "GitHub")!;
const linkedin = profile.links.find(l => l.label === "LinkedIn")!;
const current = profile.experience[0];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section className="section" id={id} aria-labelledby={`${id}-title`}>
    <h2 className="section-title" id={`${id}-title`}>{title}</h2>
    <div className="section-body">{children}</div>
  </section>;
}

export default function Home() {
  return <>
    <SiteHeader />
    <main id="main" className="container">
      <section className="hero" aria-label="Introduction">
        <Avatar />
        <div className="hero-text">
          <h1>{profile.name}</h1>
          <p className="hero-about">{profile.about}</p>
          <div className="hero-actions">
            <a className="button primary" href={profile.cvUrl} target="_blank" rel="noreferrer"><FileText size={16} /> View CV</a>
            <a className="button" href={"mailto:" + profile.email}><Mail size={16} /> Email</a>
            <a className="button icon" href={github.href} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon size={17} /></a>
            <a className="button icon" href={linkedin.href} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon size={17} /></a>
          </div>
        </div>
      </section>

      <Section id="research" title="Research">
        <p className="lead">{profile.research.interests[0]}</p>
        <p>{profile.research.interests[1]}</p>
        <ol className="directions">{profile.research.agenda.directions.map(d =>
          <li key={d.title}><h3>{d.title}</h3><p>{d.description}</p></li>
        )}</ol>
      </Section>

      <Section id="current" title="Current work">
        <article className="card current">
          <div className="row-head">
            <h3>{current.title}</h3>
            <span className="badge">Ongoing</span>
          </div>
          <p className="meta">{current.organization} · {current.period}</p>
          <p>{current.description}</p>
        </article>
      </Section>

      <Section id="projects" title="Projects">
        <div className="project-grid">{profile.projects.map(p => <ProjectEntry key={p.slug} project={p} />)}</div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="timeline">{profile.experience.slice(1).map(e => <li key={e.title}>
          <div className="row-head"><h3>{e.title}</h3><span className="meta">{e.period}</span></div>
          <p className="meta">{e.organization}</p>
          <p>{e.description}</p>
        </li>)}</ol>
      </Section>

      <Section id="education" title="Education">
        {profile.education.map(e => <div className="timeline-single" key={e.title}>
          <div className="row-head"><h3>{e.title}</h3><span className="meta">{e.period}</span></div>
          <p className="meta">{e.organization} · {e.description}</p>
        </div>)}
      </Section>

      <Section id="skills" title="Skills">
        <dl className="skills">{profile.skills.map(s => <div key={s.label}>
          <dt>{s.label}</dt>
          <dd><ul className="chips small">{s.items.map(i => <li key={i}>{i}</li>)}</ul></dd>
        </div>)}</dl>
      </Section>

      <Section id="certifications" title="Certifications">
        <ul className="cert-list">{profile.certifications.map(c => <li key={c}>{c}</li>)}</ul>
      </Section>
    </main>
    <SiteFooter />
  </>;
}
