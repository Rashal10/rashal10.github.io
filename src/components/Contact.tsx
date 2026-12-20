"use client";

import { useEffect, useState } from "react";

import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export function Contact() {
  const [copy, setCopy] = useState("");
  useEffect(() => {
    if (!copy) return;
    const id = window.setTimeout(() => setCopy(""), 3500);
    return () => window.clearTimeout(id);
  }, [copy]);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopy("Email copied"); }
    catch { setCopy("Select the email address to copy it."); }
  }

  const github = profile.links.find(l => l.label === "GitHub")!;
  const linkedin = profile.links.find(l => l.label === "LinkedIn")!;
  const channels = [
    { label: "LinkedIn", note: "Connect and message", href: linkedin.href, icon: <LinkedInIcon size={18} />, external: true },
    { label: "GitHub", note: "Code and experiments", href: github.href, icon: <GitHubIcon size={18} />, external: true },
    { label: "Curriculum vitae", note: "PDF download", href: "/resume.pdf", icon: <Download size={18} />, download: true },
  ];

  return <footer id="contact" className="contact-footer">
    <div className="footer-art" aria-hidden="true" />
    <div className="wrap section footer-section">
    <h2>Get in <em>touch.</em></h2>
    <div className="contact-line"><a className="email-link" href={"mailto:" + profile.email}><span className="email-text">{profile.email}</span><ArrowUpRight /></a>
      <button type="button" className="copy-button" aria-label="Copy email address" onClick={copyEmail}>{copy === "Email copied" ? <Check size={16} /> : <Copy size={16} />}</button>
      <span role="status" className="copy-status">{copy}</span></div>
    <div className="channels">{channels.map(c =>
      <a key={c.label} className="channel" href={c.href} target={c.external ? "_blank" : undefined} rel={c.external ? "noreferrer" : undefined} download={c.download || undefined}>
        <span className="channel-icon">{c.icon}</span>
        <span className="channel-text"><strong>{c.label}</strong><span>{c.note}</span></span>
        <ArrowUpRight size={18} className="channel-arrow" />
      </a>)}
    </div>
  </div></footer>;
}
