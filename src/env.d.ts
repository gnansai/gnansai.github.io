/// <reference path="../.astro/types.d.ts" />

interface Window {
  /** Set by the inline theme script in BaseLayout. */
  setThemeMode: (mode: "light" | "dark" | "auto") => void;
}
