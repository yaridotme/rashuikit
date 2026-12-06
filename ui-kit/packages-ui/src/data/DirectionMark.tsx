// Which way a call went, at a glance (RERP-3.13): an icon in its own colour beside the word.
// Colours are the category ones (series-*, 07-brand.md rule 11), ⛔ never red and never the
// green/yellow of a call's state, so direction and state do not read as one thing.
import { Phone, PhoneIncoming, PhoneOutgoing, type LucideIcon } from "lucide-react";
import tokens from "../theme/tokens.json";
import { useThemeMode } from "../theme/mode";

export type Direction = "inbound" | "outbound" | "internal" | "";

const LOOK: Record<Exclude<Direction, "">, { Icon: LucideIcon; label: string; color: "series-1" | "series-4" | "series-internal" }> = {
  inbound: { Icon: PhoneIncoming, label: "ورودی", color: "series-1" },
  outbound: { Icon: PhoneOutgoing, label: "خروجی", color: "series-4" },
  internal: { Icon: Phone, label: "داخلی", color: "series-internal" },
};

export type DirectionMarkProps = {
  direction: Direction | string;
  /** Icon only (the word becomes its accessible name and tooltip). */
  compact?: boolean;
  /** Tile size in px (26 in a table; larger where the direction leads a card, RERP-3.22). */
  size?: number;
};

export function DirectionMark({ direction, compact, size = 26 }: DirectionMarkProps) {
  const { mode } = useThemeMode();
  const look = LOOK[direction as keyof typeof LOOK];
  if (!look) return <span style={{ color: tokens.color[mode]["ink-500"] }}>نامعلوم</span>;
  const { Icon, label, color } = look;
  return (
    <span
      title={compact ? label : undefined}
      aria-label={compact ? label : undefined}
      role={compact ? "img" : undefined}
      style={{ display: "inline-flex", alignItems: "center", gap: tokens.space["1"], whiteSpace: "nowrap" }}
    >
      <span
        aria-hidden="true"
        style={{
          display: "inline-grid",
          placeItems: "center",
          inlineSize: size,
          blockSize: size,
          borderRadius: tokens.radius.control,
          background: tokens.color[mode]["ink-50"],
          color: tokens.color[mode][color],
          flexShrink: 0,
        }}
      >
        <Icon size={Math.round(size * 0.58)} strokeWidth={2.2} />
      </span>
      {!compact && <span>{label}</span>}
    </span>
  );
}
