// A state at a glance (RERP-3.13): a soft tile in one of five tones, a dot, and the words.
// ⛔ Colour never alone — the words always show (BRAND.md, دسترس‌پذیری). ⛔ No brand red here:
// red is the main action and errors only (07-brand.md); «danger» is for a real failure.
import type { ReactNode } from "react";
import tokens from "../theme/tokens.json";
import { useThemeMode } from "../theme/mode";

export type StatusTone = "success" | "yellow" | "warning" | "neutral" | "info" | "danger";

type Palette = { bg: string; fg: string; dot: string };

function palette(tone: StatusTone, mode: "light" | "dark"): Palette {
  const c = tokens.color[mode];
  switch (tone) {
    case "success":
      return { bg: c["success-50"], fg: c["success-700"], dot: c["success-500"] };
    case "yellow":
      return { bg: c["yellow-50"], fg: c["yellow-700"], dot: c["yellow-500"] };
    case "warning":
      return { bg: c["warning-50"], fg: c["warning-700"], dot: c["warning-500"] };
    case "info":
      return { bg: c["info-50"], fg: c["info-700"], dot: c["info-500"] };
    case "danger":
      return { bg: c["danger-50"], fg: c["danger-700"], dot: c["danger-500"] };
    case "neutral":
      return { bg: c["neutral-50"], fg: c["neutral-700"], dot: c["neutral-500"] };
    default:
      return { bg: c["ink-100"], fg: c["ink-600"], dot: c["ink-400"] };
  }
}

export type StatusTagProps = {
  tone: StatusTone;
  children: ReactNode;
  /** Replaces the dot, e.g. a Lucide icon at size 14. */
  icon?: ReactNode;
  title?: string;
};

export function StatusTag({ tone, children, icon, title }: StatusTagProps) {
  const { mode } = useThemeMode();
  const p = palette(tone, mode);
  return (
    <span
      title={title}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: tokens.space["1"],
        maxInlineSize: "100%",
        paddingBlock: tokens.space["1"],
        paddingInline: tokens.space["2"],
        borderRadius: 999,
        background: p.bg,
        color: p.fg,
        fontSize: tokens.text.table.size,
        fontWeight: tokens.font.weight.label,
        lineHeight: "20px",
        whiteSpace: "nowrap",
      }}
    >
      {icon ? (
        <span aria-hidden="true" style={{ display: "inline-flex", color: p.dot }}>
          {icon}
        </span>
      ) : (
        <span
          aria-hidden="true"
          style={{ inlineSize: 8, blockSize: 8, borderRadius: "50%", background: p.dot, flexShrink: 0 }}
        />
      )}
      <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{children}</span>
    </span>
  );
}
