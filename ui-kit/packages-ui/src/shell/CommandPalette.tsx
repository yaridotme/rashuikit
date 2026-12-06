// The quick-command window of the top bar (RERP-3.31, decision 036 item 9): a search field on
// top and the results under it in groups. Ctrl+K (⌘K on a Mac) opens it — the app owns the
// shortcut and what is found; this part owns the keys inside: ↑ ↓ move, Enter opens, Esc
// closes and focus goes back to where it was (antd's focusTriggerAfterClose).
// ⛔ A group that could not load says so (`note`), never an empty list (05-health.md).
import { Input, Modal, Typography } from "antd";
import { Search } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useId, useState } from "react";
import { faNum } from "../format/digits";
import { useThemeMode } from "../theme/mode";
import tokens from "../theme/tokens.json";

export type CommandItem = {
  key: string;
  label: ReactNode;
  /** Plain text of the label, for the screen reader and the tooltip. */
  text: string;
  icon?: ReactNode;
  /** Shown at the end of the row, quieter (a code, a page group). */
  hint?: ReactNode;
};

export type CommandGroup = {
  key: string;
  label: string;
  items: CommandItem[];
  /** Instead of items: «searching…», «could not search», «nothing found». */
  note?: string;
  noteTone?: "secondary" | "danger";
};

export type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  query: string;
  onQueryChange: (q: string) => void;
  groups: CommandGroup[];
  onSelect: (key: string) => void;
  placeholder?: string;
};

/** True on a Mac or iPhone: the shortcut is ⌘K there. */
export function isApple(): boolean {
  return typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent);
}

/** «Ctrl K» or «⌘K», as the person's keyboard says it. */
export function shortcutLabel(): string {
  return isApple() ? "⌘K" : "Ctrl K";
}

/** The key chip of a shortcut, left-to-right inside the Persian text. */
export function Kbd({ children }: { children: ReactNode }) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  return (
    <kbd
      className="rasam-ltr"
      style={{
        fontFamily: "inherit",
        fontSize: tokens.text.micro.size,
        lineHeight: `${tokens.text.micro.line}px`,
        paddingInline: tokens.space["2"],
        borderRadius: tokens.radius.control,
        border: `1px solid ${c["ink-200"]}`,
        background: c["ink-50"],
        color: c["ink-600"],
      }}
    >
      {children}
    </kbd>
  );
}

export function CommandPalette({
  open,
  onClose,
  query,
  onQueryChange,
  groups,
  onSelect,
  placeholder = "جستجو…",
}: CommandPaletteProps) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const id = useId();
  const flat = groups.flatMap((g) => g.items);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  // The highlighted row is derived: the one chosen if it is still there, else the first.
  const active = flat.find((i) => i.key === activeKey) ?? flat[0];
  const optionId = (key: string) => `${id}-${key.replace(/[^\w-]/g, "_")}`;

  const choose = (key: string) => {
    onSelect(key);
    onClose();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!flat.length) return;
    const at = active ? flat.indexOf(active) : -1;
    const move = (to: number) => {
      e.preventDefault();
      const next = flat[(to + flat.length) % flat.length];
      if (!next) return;
      setActiveKey(next.key);
      document.getElementById(optionId(next.key))?.scrollIntoView({ block: "nearest" });
    };
    if (e.key === "ArrowDown") move(at + 1);
    else if (e.key === "ArrowUp") move(at - 1);
    else if (e.key === "Home" && e.ctrlKey) move(0);
    else if (e.key === "End" && e.ctrlKey) move(flat.length - 1);
    else if (e.key === "Enter" && active) {
      e.preventDefault();
      choose(active.key);
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      closable={false}
      destroyOnHidden
      width={640}
      style={{ insetBlockStart: "12vh" }}
      styles={{ body: { padding: 0 }, container: { padding: 0, overflow: "hidden" } }}
      aria-label="جستجو و فرمان سریع"
    >
      <div style={{ padding: tokens.space["3"], borderBlockEnd: `1px solid ${c["ink-100"]}` }}>
        <Input
          autoFocus
          variant="borderless"
          size="large"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          prefix={<Search size={tokens.icon.lg} aria-hidden="true" style={{ color: c["ink-500"] }} />}
          role="combobox"
          aria-expanded
          aria-controls={`${id}-list`}
          aria-activedescendant={active ? optionId(active.key) : undefined}
          aria-label={placeholder}
        />
      </div>
      <div
        id={`${id}-list`}
        role="listbox"
        aria-label="نتیجه‌ها"
        style={{ maxBlockSize: "min(60vh, 480px)", overflowY: "auto", padding: tokens.space["2"] }}
      >
        {groups.map((g) => (
          <div key={g.key} role="group" aria-label={g.label} style={{ marginBlockEnd: tokens.space["2"] }}>
            <div
              style={{
                paddingInline: tokens.space["3"],
                paddingBlock: tokens.space["1"],
                fontSize: tokens.text.micro.size,
                fontWeight: tokens.text.micro.weight,
                color: c["ink-500"],
              }}
            >
              {g.label}
            </div>
            {g.note && !g.items.length && (
              <Typography.Text
                type={g.noteTone ?? "secondary"}
                style={{ display: "block", paddingInline: tokens.space["3"], paddingBlock: tokens.space["2"] }}
              >
                {g.note}
              </Typography.Text>
            )}
            {g.items.map((item) => {
              const on = item.key === active?.key;
              return (
                <div
                  key={item.key}
                  id={optionId(item.key)}
                  role="option"
                  aria-selected={on}
                  aria-label={item.text}
                  onMouseMove={() => !on && setActiveKey(item.key)}
                  onClick={() => choose(item.key)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: tokens.space["3"],
                    minBlockSize: tokens.control.height,
                    paddingInline: tokens.space["3"],
                    borderRadius: tokens.radius.control,
                    cursor: "pointer",
                    background: on ? c["ink-100"] : "transparent",
                    color: c["ink-900"],
                  }}
                >
                  <span style={{ display: "inline-flex", color: on ? c["brand-text"] : c["ink-600"] }} aria-hidden="true">
                    {item.icon}
                  </span>
                  <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {item.label}
                  </span>
                  {item.hint && (
                    <span style={{ flexShrink: 0, fontSize: tokens.text.caption.size, color: c["ink-500"] }}>{item.hint}</span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
        {!groups.length && (
          <Typography.Text type="secondary" style={{ display: "block", padding: tokens.space["3"] }}>
            چیزی برای نشان دادن نیست.
          </Typography.Text>
        )}
      </div>
      <div
        style={{
          display: "flex",
          gap: tokens.space["4"],
          flexWrap: "wrap",
          paddingInline: tokens.space["4"],
          paddingBlock: tokens.space["2"],
          borderBlockStart: `1px solid ${c["ink-100"]}`,
          fontSize: tokens.text.caption.size,
          color: c["ink-500"],
        }}
      >
        <span>
          <Kbd>↑ ↓</Kbd> جابه‌جایی
        </span>
        <span>
          <Kbd>Enter</Kbd> باز کردن
        </span>
        <span>
          <Kbd>Esc</Kbd> بستن
        </span>
        {flat.length > 0 && <span style={{ marginInlineStart: "auto" }}>{faNum(flat.length)} نتیجه</span>}
      </div>
    </Modal>
  );
}

/** The search box of the bar: looks like a field, opens the window (a button underneath). */
export function SearchTrigger({ onOpen, label }: { onOpen: () => void; label: string }) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  return (
    <button
      type="button"
      className="rasam-search-trigger"
      onClick={onOpen}
      aria-label={`${label} (${shortcutLabel()})`}
      aria-haspopup="dialog"
      style={{
        display: "flex",
        alignItems: "center",
        gap: tokens.space["2"],
        inlineSize: "100%",
        blockSize: tokens.control.height,
        paddingInline: tokens.space["3"],
        border: `1px solid ${c["ink-200"]}`,
        borderRadius: tokens.radius.control,
        background: c["ink-50"],
        color: c["ink-500"],
        font: "inherit",
        cursor: "text",
        textAlign: "start",
      }}
    >
      <Search size={tokens.icon.md} aria-hidden="true" />
      <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {label}
      </span>
      <Kbd>{shortcutLabel()}</Kbd>
    </button>
  );
}
