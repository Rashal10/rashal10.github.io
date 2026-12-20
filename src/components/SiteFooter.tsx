import { FileText, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const github = profile.links.find(l => l.label === "GitHub")!;
const linkedin = profile.links.find(l => l.label === "LinkedIn")!;

export function SiteFooter() {
  return <footer className="site-footer" id="contact">
    <img className="footer-image" src="/media/footer-harbour.webp" alt="" width="2000" height="1125" loading="lazy" />
    <div className="container footer-content">
      <h2>Get in touch</h2>
      <p>I am open to research collaborations, internships or just discussing about cool things. hmu! :)</p>
      <a className="footer-email" href={"mailto:" + profile.email}>{profile.email}</a>
      <div className="footer-links">
        <a href={"mailto:" + profile.email}><Mail size={16} /> Email</a>
        <a href={github.href} target="_blank" rel="noreferrer"><GitHubIcon size={16} /> GitHub</a>
        <a href={linkedin.href} target="_blank" rel="noreferrer"><LinkedInIcon size={16} /> LinkedIn</a>
        <a href="/resume.pdf"><FileText size={16} /> CV</a>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {profile.name}</p>
    </div>
  </footer>;
}
