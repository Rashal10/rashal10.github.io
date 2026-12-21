import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export default function NotFound() {
  return <>
    <SiteHeader />
    <main id="main" className="container article">
      <p className="eyebrow">404</p>
      <header className="article-header">
        <h1>Page not found</h1>
        <p className="hero-about">The page you are looking for does not exist or has been moved.</p>
        <div className="hero-actions">
          <a className="button primary" href="/"><ArrowLeft size={16} /> Back home</a>
        </div>
      </header>
    </main>
    <SiteFooter />
  </>;
}
