"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const github = profile.links.find(l => l.label === "GitHub")!;
const linkedin = profile.links.find(l => l.label === "LinkedIn")!;

export function SiteFooter() {
  const [imageSource, setImageSource] = useState("/media/footer-harbour-display.webp");
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (image.current?.complete && image.current.naturalWidth === 0) {
      setImageSource("/media/footer-harbour.jpg");
    }
  }, []);
  return <footer className="site-footer" id="contact">
    <img ref={image} className="footer-image" src={imageSource} alt="" width="2000" height="1125" loading="eager" decoding="async" onError={() => setImageSource(current => current === "/media/footer-harbour.jpg" ? current : "/media/footer-harbour.jpg")} />
    <div className="container footer-content">
      <h2>Get in touch</h2>
      <p>I am open to research collaborations, internships or just discussing cool things. hmu! :)</p>
      <a className="footer-email" href={"mailto:" + profile.email}>{profile.email}</a>
      <div className="footer-links">
        <a href={"mailto:" + profile.email}><Mail size={16} /> Email</a>
        <a href={github.href} target="_blank" rel="noreferrer"><GitHubIcon size={16} /> GitHub</a>
        <a href={linkedin.href} target="_blank" rel="noreferrer"><LinkedInIcon size={16} /> LinkedIn</a>
        <a href={profile.cvUrl} target="_blank" rel="noreferrer"><FileText size={16} /> CV</a>
      </div>
    </div>
  </footer>;
}
