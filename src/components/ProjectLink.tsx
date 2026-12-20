"use client";

import type { ReactNode } from "react";
import { openProject } from "./scroll";

export function ProjectLink({ slug, children }: { slug: string; children: ReactNode }) {
  return <button type="button" className="text-link" onClick={() => openProject(slug)}>{children}</button>;
}
