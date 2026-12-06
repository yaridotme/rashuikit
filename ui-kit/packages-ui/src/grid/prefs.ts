// What a person chose for tables, kept in this browser (owner, 2026-11-25, RERP-3.33): the row
// density — one choice for every table — and, per table, the columns they hid. ⛔ Not on the
// server: a phone and a desk usually want different densities.
import type { ColDef } from "ag-grid-community";
import { useCallback, useMemo, useSyncExternalStore } from "react";
import tokens from "../theme/tokens.json";

export type Density = "compact" | "normal" | "comfortable";

export const DENSITIES: { value: Density; label: string }[] = [
  { value: "compact", label: "فشرده" },
  { value: "normal", label: "معمول" },
  { value: "comfortable", label: "راحت" },
];

/** Row height of each density; «normal» is the control height (44 on touch, decision 036). */
export function densityHeight(d: Density, touch: boolean): number {
  if (d === "compact") return tokens.control["height-dense"];
  if (d === "comfortable") return tokens.grid["row-comfortable"];
  return touch ? tokens.control["height-touch"] : tokens.control.height;
}

const DENSITY_KEY = "rasam.grid.density";
const COLUMNS_KEY = (table: string) => `rasam.grid.${table}.hidden`;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

function subscribe(cb: () => void) {
  listeners.add(cb);
  // Another tab changed it: follow.
  const onStorage = (e: StorageEvent) => e.key?.startsWith("rasam.grid.") && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // storage off (private mode): the default, every time
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // storage off: the choice lasts this page only
  }
  notify();
}

export function useDensity(): [Density, (d: Density) => void] {
  const raw = useSyncExternalStore(subscribe, () => read(DENSITY_KEY), () => null);
  const d: Density = raw === "compact" || raw === "comfortable" ? raw : "normal";
  return [d, useCallback((next: Density) => write(DENSITY_KEY, next === "normal" ? null : next), [])];
}

export type ColumnChoice = { id: string; label: string; visible: boolean };

export type GridColumns<T> = {
  /** The columns with the person's hidden ones `hide`: give these to DataGrid. */
  columns: ColDef<T>[];
  /** For the toolbar's «ستون‌ها». */
  choices: ColumnChoice[];
  toggle: (id: string) => void;
  reset: () => void;
};

const idOf = <T>(c: ColDef<T>) => String(c.colId ?? c.field);

/** The table's columns with the ones this person hid in this browser. `table` names the table
 * once and for good («calls.history»), since it is the key of what was saved. A column that
 * is `hide` in the page's own definition stays hidden and out of the list. */
export function useGridColumns<T>(table: string, columns: ColDef<T>[]): GridColumns<T> {
  const raw = useSyncExternalStore(subscribe, () => read(COLUMNS_KEY(table)), () => null);
  return useMemo(() => {
    let hidden: string[] = [];
    try {
      const v: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(v)) hidden = v.filter((x): x is string => typeof x === "string");
    } catch {
      hidden = [];
    }
    const own = columns.filter((c) => !c.hide);
    const choices = own.map((c) => ({ id: idOf(c), label: c.headerName ?? idOf(c), visible: !hidden.includes(idOf(c)) }));
    const save = (next: string[]) => write(COLUMNS_KEY(table), next.length ? JSON.stringify(next) : null);
    return {
      columns: columns.map((c) => (hidden.includes(idOf(c)) ? { ...c, hide: true } : c)),
      choices,
      toggle: (id: string) => {
        if (hidden.includes(id)) save(hidden.filter((h) => h !== id));
        // ⛔ Never every column: the last one stays.
        else if (choices.filter((ch) => ch.visible).length > 1) save([...hidden, id]);
      },
      reset: () => save([]),
    };
  }, [raw, columns, table]);
}
