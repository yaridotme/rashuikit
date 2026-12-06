// Touch or narrow screen (decision 036): controls are 40px on a desktop and 44px — the safe
// size for a finger — on a phone or any coarse pointer (a tablet in the warehouse, say).
import { useSyncExternalStore } from "react";
import tokens from "./tokens.json";

const QUERY = `(max-width: ${tokens.layout["touch-below"] - 1}px), (pointer: coarse)`;

function subscribe(cb: () => void): () => void {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/** True on a phone-width screen or a coarse (finger) pointer. */
export function useTouch(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
