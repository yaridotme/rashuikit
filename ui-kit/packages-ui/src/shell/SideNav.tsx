// The two-tier side menu (decision 036, RERP-3.30): a narrow rail of modules on the start
// side (right in RTL) and, beside it, the pages of the chosen module under group headings.
// Wide screens pin the panel (the person may fold it away; the choice stays in localStorage);
// a tablet, or a folded panel, opens it over the page from the rail. Phones use the drawer of
// AppShell instead. ⛔ Logical properties only; ⛔ brand red only for the active place.
import { Tooltip } from "antd";
import { Badge } from "../data/Badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import tokens from "../theme/tokens.json";
import { useThemeMode } from "../theme/mode";

/** A page in a module's panel. `count`: a number waiting there, in Persian digits. */
export type ShellMenuItem = {
  key: string;
  label: string;
  icon?: ReactNode;
  count?: number;
  /** The heading inside the panel it sits under. */
  group?: string;
};

/** A module of the rail and its pages. `bottom`: pinned to the foot of the rail. */
export type ShellModule = {
  key: string;
  label: string;
  icon: ReactNode;
  bottom?: boolean;
  items: ShellMenuItem[];
};

const L = tokens.layout;
const FOLD_KEY = "rasam.menu.panel";

function storedFolded(): boolean {
  try {
    return localStorage.getItem(FOLD_KEY) === "folded";
  } catch {
    return false;
  }
}

function saveFolded(folded: boolean): void {
  try {
    if (folded) localStorage.setItem(FOLD_KEY, "folded");
    else localStorage.removeItem(FOLD_KEY);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
}

/** The module a page belongs to (the active one lights its module). */
export function moduleOf(modules: ShellModule[], activeKey: string): ShellModule | undefined {
  return modules.find((m) => m.items.some((i) => i.key === activeKey));
}

const sum = (items: ShellMenuItem[]) => items.reduce((n, i) => n + (i.count ?? 0), 0);

function go(e: MouseEvent, key: string, onNavigate: (key: string) => void) {
  // A real link (open in a new tab works); a plain click stays in the app.
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  onNavigate(key);
}

function Rail({
  modules,
  current,
  shown,
  onPick,
  onHover,
}: {
  modules: ShellModule[];
  current?: string;
  shown?: string;
  onPick: (m: ShellModule) => void;
  /** A mouse rests on a module (never touch: a finger taps instead). */
  onHover?: (m: ShellModule) => void;
}) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const button = (m: ShellModule) => {
    const active = m.key === current;
    const count = sum(m.items);
    return (
      <li key={m.key}>
        <button
          type="button"
          onClick={() => onPick(m)}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") onHover?.(m);
          }}
          aria-current={active ? "true" : undefined}
          aria-expanded={shown === m.key ? true : undefined}
          aria-label={count ? `${m.label} — ${count} مورد منتظر` : m.label}
          className="rasam-rail-item"
          style={{
            position: "relative",
            inlineSize: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: tokens.space["1"],
            paddingBlock: tokens.space["2"],
            paddingInline: tokens.space["1"],
            border: "none",
            borderRadius: tokens.radius.button,
            background: active ? c["brand-50"] : "transparent",
            color: active ? c["brand-text"] : c["ink-600"],
            cursor: "pointer",
            font: "inherit",
          }}
        >
          {/* The active bar on the start edge of the rail (right in RTL). */}
          {active && (
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                insetInlineStart: -6,
                insetBlock: 10,
                inlineSize: 3,
                borderRadius: 3,
                background: c["brand-500"],
              }}
            />
          )}
          <Badge count={count} size="small" offset={[-2, 2]}>
            <span style={{ display: "inline-flex", color: "inherit" }}>{m.icon}</span>
          </Badge>
          <span
            style={{
              fontSize: tokens.text.micro.size,
              lineHeight: `${tokens.text.micro.line}px`,
              fontWeight: active ? tokens.font.weight.subtitle : tokens.font.weight.label,
              textAlign: "center",
              maxInlineSize: "100%",
              overflowWrap: "anywhere",
            }}
          >
            {m.label}
          </span>
        </button>
      </li>
    );
  };
  return (
    <nav
      aria-label="بخش‌ها"
      style={{
        inlineSize: L.rail,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingBlock: tokens.space["3"],
        paddingInline: tokens.space["2"],
        background: c["ink-0"],
        borderInlineEnd: `1px solid ${c["ink-100"]}`,
        overflowY: "auto",
      }}
    >
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: tokens.space["1"] }}>
        {modules.filter((m) => !m.bottom).map(button)}
      </ul>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: tokens.space["1"] }}>
        {modules.filter((m) => m.bottom).map(button)}
      </ul>
    </nav>
  );
}

/** The pages of one module, under their group headings. Also used by the phone drawer. */
export function ModulePages({
  module,
  activeKey,
  onNavigate,
}: {
  module: ShellModule;
  activeKey: string;
  onNavigate: (key: string) => void;
}) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const groups: { name?: string; items: ShellMenuItem[] }[] = [];
  for (const item of module.items) {
    const last = groups[groups.length - 1];
    if (last && last.name === item.group) last.items.push(item);
    else groups.push({ name: item.group, items: [item] });
  }
  return (
    <>
      {groups.map((g, gi) => (
        <div key={g.name ?? gi} role="group" aria-label={g.name}>
          {g.name && (
            <div
              aria-hidden="true"
              style={{
                paddingInline: tokens.space["3"],
                paddingBlockStart: gi === 0 ? 0 : tokens.space["4"],
                paddingBlockEnd: tokens.space["1"],
                fontSize: tokens.text.caption.size,
                lineHeight: `${tokens.text.caption.line}px`,
                color: c["ink-500"],
              }}
            >
              {g.name}
            </div>
          )}
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: tokens.space["1"] }}>
            {g.items.map((item) => {
              const active = item.key === activeKey;
              return (
                <li key={item.key}>
                  <a
                    href={item.key}
                    onClick={(e) => go(e, item.key, onNavigate)}
                    aria-current={active ? "page" : undefined}
                    className="rasam-panel-item"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: tokens.space["3"],
                      minBlockSize: tokens.control.height,
                      paddingInline: tokens.space["3"],
                      borderRadius: tokens.radius.button,
                      background: active ? c["brand-50"] : undefined,
                      color: active ? c["brand-text"] : c["ink-700"],
                      fontWeight: active ? tokens.font.weight.subtitle : tokens.font.weight.body,
                      textDecoration: "none",
                    }}
                  >
                    <span style={{ display: "inline-flex", flexShrink: 0 }}>{item.icon}</span>
                    <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.label}
                    </span>
                    {item.count ? <Badge count={item.count} size="small" /> : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}

function Panel({
  module,
  activeKey,
  onNavigate,
  onFold,
  foldLabel,
  floating,
}: {
  module: ShellModule;
  activeKey: string;
  onNavigate: (key: string) => void;
  onFold: () => void;
  foldLabel: string;
  floating: boolean;
}) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const s = tokens.shadow[mode];
  return (
    <nav
      aria-label={`صفحه‌های ${module.label}`}
      style={{
        inlineSize: L.panel,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        background: c["ink-0"],
        borderInlineEnd: `1px solid ${c["ink-100"]}`,
        boxShadow: floating ? s.raised : undefined,
        overflowY: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: tokens.space["2"],
          paddingBlock: tokens.space["3"],
          paddingInline: tokens.space["4"],
          borderBlockEnd: `1px solid ${c["ink-100"]}`,
        }}
      >
        <span
          key={module.key}
          className="rasam-fade-in"
          style={{
            fontSize: tokens.text["heading-2"].size,
            lineHeight: `${tokens.text["heading-2"].line}px`,
            fontWeight: tokens.text["heading-2"].weight,
            color: c["ink-900"],
          }}
        >
          {module.label}
        </span>
        <Tooltip title={foldLabel}>
          <button
            type="button"
            onClick={onFold}
            aria-label={foldLabel}
            className="rasam-panel-fold"
            style={{
              display: "grid",
              placeItems: "center",
              inlineSize: 32,
              blockSize: 32,
              flexShrink: 0,
              border: `1px solid ${c["ink-200"]}`,
              borderRadius: tokens.radius.control,
              background: c["ink-0"],
              color: c["ink-600"],
              cursor: "pointer",
            }}
          >
            {/* In RTL a pinned panel folds toward the rail on the right; a floating one pins leftward. */}
            {floating ? <ChevronLeft size={tokens.icon.md} aria-hidden="true" /> : <ChevronRight size={tokens.icon.md} aria-hidden="true" />}
          </button>
        </Tooltip>
      </div>
      <div key={module.key} className="rasam-fade-in" style={{ padding: tokens.space["2"] }}>
        <ModulePages module={module} activeKey={activeKey} onNavigate={onNavigate} />
      </div>
    </nav>
  );
}

export type SideNavProps = {
  modules: ShellModule[];
  activeKey: string;
  onNavigate: (key: string) => void;
  /** Wide enough to pin the panel beside the page. */
  pinnable: boolean;
  /** Distance from the top of the window (the header). */
  top: number;
};

/** The rail plus the panel, for tablets and desktops. */
export function SideNav({ modules, activeKey, onNavigate, pinnable, top }: SideNavProps) {
  const [folded, setFolded] = useState(storedFolded);
  // The module whose panel floats over the page (tablet, or a folded panel), if any.
  // It remembers the page it was opened on, so changing page closes it without an effect,
  // and whether a resting mouse opened it (then leaving closes it after a pause).
  const [float, setFloat] = useState<{ key: string; on: string; hover: boolean } | undefined>();
  const floatKey = float?.on === activeKey ? float.key : undefined;
  // The last floating module stays drawn while it fades out (RERP-3.39).
  const [lastKey, setLastKey] = useState<string | undefined>();
  // One-off motions: the pinned panel sliding in after «keep open», out after «fold».
  const [pinIn, setPinIn] = useState(false);
  const [foldOut, setFoldOut] = useState(false);
  const current = moduleOf(modules, activeKey);
  const pinned = pinnable && !folded;
  const pinnedModule = current ?? modules[0];
  const floatModule = modules.find((m) => m.key === (floatKey ?? lastKey));
  const wrap = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const stopTimer = () => {
    clearTimeout(timer.current);
    timer.current = undefined;
  };
  const open = (key: string, hover = false) => {
    stopTimer();
    setLastKey(key);
    setFloat({ key, on: activeKey, hover });
  };
  const close = () => {
    stopTimer();
    setFloat(undefined);
  };

  // A floating panel closes on Escape, on a click outside, and when the page changes.
  useEffect(() => {
    if (!floatKey || pinned) return;
    const away = (e: globalThis.MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) {
        clearTimeout(timer.current);
        setFloat(undefined);
      }
    };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [floatKey, pinned]);
  useEffect(() => stopTimer, []);

  const pick = (m: ShellModule) => {
    if (pinned) {
      // Pinned: the rail goes to the module's first page; its panel shows its pages.
      const first = m.items[0];
      if (first && m.key !== current?.key) onNavigate(first.key);
      return;
    }
    // Folded or tablet: the rail opens the module's pages over the page (again = close).
    if (floatKey === m.key && !float?.hover) close();
    else open(m.key);
  };
  // Owner (RERP-3.39): with the panel folded, a resting mouse opens a module's pages…
  const hover = (m: ShellModule) => {
    if (pinned) return;
    if (!floatKey || float?.hover) open(m.key, true);
  };
  // …and they fade away a little after the mouse leaves the rail and the panel.
  const leave = () => {
    if (pinned || !floatKey || !float?.hover) return;
    stopTimer();
    timer.current = setTimeout(close, tokens.motion.linger * 1000);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && floatKey && !pinned) {
      close();
      (wrap.current?.querySelector("[aria-expanded='true']") as HTMLElement | null)?.focus();
    }
  };
  const fold = () => {
    if (pinned) {
      // The pinned panel becomes the floating one and slides away over the page.
      setFolded(true);
      saveFolded(true);
      setLastKey(pinnedModule?.key);
      setFoldOut(true);
      close();
    } else if (pinnable) {
      setFolded(false);
      saveFolded(false);
      setPinIn(true);
      close();
    } else {
      close();
    }
  };

  const { mode } = useThemeMode();
  // Colours and motion for styles.css (it has no tokens of its own).
  const vars = {
    "--rasam-nav-hover": tokens.color[mode]["ink-100"],
    "--rasam-focus": tokens.color[mode]["brand-500"],
    "--rasam-rail": `${L.rail}px`,
    "--rasam-mid": `${tokens.motion.mid}s`,
    "--rasam-slow": `${tokens.motion.slow}s`,
    "--rasam-ease": tokens.motion.ease,
  } as CSSProperties;
  const floatOpen = Boolean(floatKey) && !pinned;
  return (
    <div
      ref={wrap}
      onKeyDown={onKey}
      onMouseEnter={stopTimer}
      onMouseLeave={leave}
      style={{
        ...vars,
        position: "sticky",
        insetBlockStart: top,
        blockSize: `calc(100vh - ${top}px)`,
        display: "flex",
        flexShrink: 0,
        zIndex: tokens.layer["side-nav"],
      }}
    >
      <Rail modules={modules} current={current?.key} shown={floatOpen ? floatKey : undefined} onPick={pick} onHover={hover} />
      {pinned && pinnedModule && (
        <div
          className={pinIn ? "rasam-pin-in" : undefined}
          onAnimationEnd={() => setPinIn(false)}
          style={{ display: "flex" }}
        >
          <Panel
            module={pinnedModule}
            activeKey={activeKey}
            onNavigate={onNavigate}
            onFold={fold}
            foldLabel="جمع کردن فهرست صفحه‌ها"
            floating={false}
          />
        </div>
      )}
      {/* Always drawn while not pinned, so it can slide and fade both ways; a closed one is
          hidden, inert and out of the Tab order. */}
      {!pinned && floatModule && (
        <div
          className="rasam-float"
          data-open={floatOpen ? "" : undefined}
          data-anim={foldOut ? "out" : undefined}
          onAnimationEnd={() => setFoldOut(false)}
          inert={!floatOpen}
        >
          <Panel
            module={floatModule}
            activeKey={activeKey}
            onNavigate={onNavigate}
            onFold={fold}
            foldLabel={pinnable ? "باز نگه داشتن فهرست صفحه‌ها" : "بستن فهرست صفحه‌ها"}
            floating
          />
        </div>
      )}
    </div>
  );
}
