import { useEffect, useState } from "react";

const query = "(prefers-color-scheme: dark)";
const colors = { light: "#faf9f7", dark: "#0f0f11" };
const storedTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

/** Follows the system theme until the visitor picks one, then remembers it. */
export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || (window.matchMedia(query).matches ? "dark" : "light"),
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", colors[theme]);
  }, [theme]);
  useEffect(() => {
    const media = window.matchMedia(query);
    const follow = (event) => {
      if (!storedTheme()) setTheme(event.matches ? "dark" : "light");
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* The choice still applies for this visit. */
    }
    setTheme(next);
  };
  return [theme, toggle];
}
