export type Theme = "dark" | "light";

// Runs before paint: use the saved choice, otherwise follow the device setting.
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})()`;

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function setTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
  dispatchEvent(new CustomEvent("theme:change", { detail: next }));
}
