// One cell of the access matrix (decision 049, RERP-3.67): «غیرمجاز / فقط مشاهده / مجاز» for a
// permission with a view/manage pair, and «غیرمجاز / مجاز» for a lone one, where the eye is not
// shown at all (⛔ not greyed out: «فقط مشاهده» means nothing for «تماس با یک کلیک»).
// A group row passes "mixed" when its permissions differ: no part is picked and «ترکیبی» shows.
// A part the person may not pick carries its reason in the tooltip (delegation: «only what you
// have», 01-identity.md). ⛔ Colour never alone: each part has an icon and a name for readers.
// ⛔ No brand red here: red is the page's «ذخیره تغییرات» only (07-brand.md).
import { Tooltip } from "antd";
import { Ban, Check, Eye, type LucideIcon } from "lucide-react";
import { type KeyboardEvent, useRef } from "react";
import { useThemeMode } from "../theme/mode";
import tokens from "../theme/tokens.json";
import { useTouch } from "../theme/touch";

export type AccessLevel = "off" | "view" | "on";

export const ACCESS_LABEL: Record<AccessLevel, string> = {
  off: "غیرمجاز",
  view: "فقط مشاهده",
  on: "مجاز",
};

export type AccessToggleProps = {
  /** "mixed" = a group whose permissions are not all the same. */
  value: AccessLevel | "mixed";
  /** true: three parts (a view/manage pair); false: «غیرمجاز / مجاز» only. */
  triState: boolean;
  onChange?: (v: AccessLevel) => void;
  /** Parts that may not be picked, each with its reason (shown in the tooltip). */
  blocked?: Partial<Record<AccessLevel, string>>;
  /** The whole control is read-only, with this reason (e.g. «مدیر کل همیشه همه را دارد»). */
  locked?: string;
  /** What the cell is about, for screen readers: «پرونده مشتریان، کارشناس فروش». */
  label: string;
  /** The words beside "mixed": «ترکیبی» on a group; e.g. «از نقش‌ها» on a user's own column. */
  mixedLabel?: string;
};

const ICON: Record<AccessLevel, LucideIcon> = { off: Ban, view: Eye, on: Check };

export function AccessToggle({
  value,
  triState,
  onChange,
  blocked,
  locked,
  label,
  mixedLabel = "ترکیبی",
}: AccessToggleProps) {
  const { mode } = useThemeMode();
  const touch = useTouch();
  const c = tokens.color[mode];
  const levels: AccessLevel[] = triState ? ["off", "view", "on"] : ["off", "on"];
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const side = touch ? tokens.control["height-touch"] : tokens.control["height-sm"];
  const picked: Record<AccessLevel, { bg: string; fg: string }> = {
    off: { bg: c["neutral-50"], fg: c["neutral-700"] },
    view: { bg: c["info-50"], fg: c["info-700"] },
    on: { bg: c["success-50"], fg: c["success-700"] },
  };
  // Roving focus (one tab stop): arrows move between the parts, in reading order (RTL).
  const focusable = value === "mixed" ? levels[0] : value;
  const move = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowLeft" ? 1 : e.key === "ArrowRight" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + levels.length) % levels.length;
    refs.current[next]?.focus();
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: tokens.space["2"] }}>
      <span
        role="radiogroup"
        aria-label={label}
        aria-disabled={locked ? true : undefined}
        style={{
          display: "inline-flex",
          padding: tokens.space["1"] / 2,
          gap: tokens.space["1"] / 2,
          borderRadius: tokens.radius.control,
          border: `1px solid ${c["ink-200"]}`,
          background: c["ink-0"],
        }}
      >
        {levels.map((lv, i) => {
          const Icon = ICON[lv];
          const on = value === lv;
          const why = locked ?? blocked?.[lv];
          const disabled = Boolean(why) && !on;
          return (
            <Tooltip key={lv} title={why ? `${ACCESS_LABEL[lv]}: ${why}` : ACCESS_LABEL[lv]}>
              <button
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={ACCESS_LABEL[lv]}
                aria-disabled={disabled || Boolean(locked) || undefined}
                tabIndex={lv === focusable ? 0 : -1}
                onKeyDown={(e) => move(e, i)}
                onClick={() => {
                  if (!disabled && !locked && !on) onChange?.(lv);
                }}
                className="rasam-access-part"
                style={{
                  inlineSize: side,
                  blockSize: side - 6,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: 0,
                  borderRadius: tokens.radius.control - 2,
                  background: on ? picked[lv].bg : "transparent",
                  color: on ? picked[lv].fg : c["ink-500"],
                  cursor: disabled || locked ? "not-allowed" : on ? "default" : "pointer",
                  opacity: disabled ? tokens.disabled.opacity : 1,
                }}
              >
                <Icon size={tokens.icon.md} aria-hidden="true" strokeWidth={on ? 2.5 : 2} />
              </button>
            </Tooltip>
          );
        })}
      </span>
      {value === "mixed" && (
        <span style={{ fontSize: tokens.text.caption.size, color: c["ink-500"], whiteSpace: "nowrap" }}>{mixedLabel}</span>
      )}
    </span>
  );
}
