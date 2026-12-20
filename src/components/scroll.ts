type LenisLike = { scrollTo: (target: number, options?: { duration?: number }) => void };

export function scrollToSection(id: string) {
  const el = id === "top" || id === "" ? null : document.getElementById(id);
  if (id !== "top" && id !== "" && !el) return;
  const y = el ? Math.max(0, el.getBoundingClientRect().top + scrollY - (document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0)) : 0;
  const lenis = (window as unknown as { __lenis?: LenisLike | null }).__lenis;
  if (lenis) lenis.scrollTo(y, { duration: 1.3 });
  else scrollTo({ top: y, behavior: "smooth" });
}

export function openProject(slug: string) {
  dispatchEvent(new CustomEvent("project:open", { detail: slug }));
}
