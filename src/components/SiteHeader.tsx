import { profile } from "../data/profile";
import { ThemeToggle } from "./ThemeToggle";

const sections = [
  { href: "/#research", label: "Research" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return <header className="site-header">
    <div className="container header-inner">
      <a className="brand" href="/">{profile.name}</a>
      <nav aria-label="Sections">
        {sections.map(s => <a key={s.href} href={s.href}>{s.label}</a>)}
        <a href={profile.cvUrl} target="_blank" rel="noreferrer">CV</a>
      </nav>
      <ThemeToggle />
    </div>
  </header>;
}
