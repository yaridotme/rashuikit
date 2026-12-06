// Light / dark (brand/rasam/BRAND.md, «حالت تیره»): follow the system unless the user chose.
// The choice is in localStorage «theme»; «system» means nothing is stored. ⛔ The page sets
// data-theme on <html> BEFORE the first paint (THEME_BOOT_SCRIPT in index.html), so a dark
// page never flashes white; this module keeps it in step afterwards.
import { useSyncExternalStore } from "react";
import type { Mode } from "./theme";

export type ThemeChoice = "system" | "light" | "dark";
const KEY = "theme";
const listeners = new Set<() => void>();

function stored(): ThemeChoice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system"; // private window, blocked storage: follow the system
  }
}

const media = () => window.matchMedia("(prefers-color-scheme: dark)");

export function currentMode(): Mode {
  const choice = stored();
  if (choice !== "system") return choice;
  return media().matches ? "dark" : "light";
}

function apply(): void {
  document.documentElement.dataset.theme = currentMode();
  listeners.forEach((l) => l());
}

export function setThemeChoice(choice: ThemeChoice): void {
  try {
    if (choice === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
  apply();
}

/** system → light → dark → system */
export function nextThemeChoice(choice: ThemeChoice): ThemeChoice {
  return choice === "system" ? "light" : choice === "light" ? "dark" : "system";
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  const m = media();
  m.addEventListener("change", apply);
  return () => {
    listeners.delete(cb);
    m.removeEventListener("change", apply);
  };
}

export function useThemeMode(): { mode: Mode; choice: ThemeChoice } {
  const mode = useSyncExternalStore(subscribe, currentMode, () => "light" as Mode);
  const choice = useSyncExternalStore(subscribe, stored, () => "system" as ThemeChoice);
  return { mode, choice };
}


export { THEME_BOOT_SCRIPT } from "./boot";
