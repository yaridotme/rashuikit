// The bar of group actions (RERP-3.33): when rows are picked, it stands at the bottom of the
// screen with their count, the actions, and «لغو انتخاب». ⛔ It shows only the actions the page
// gives — the ones this person may do; the actions themselves (group SMS…) are each part's own
// work. No action = the page gives the table no checkboxes at all.
import { Button } from "antd";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { faNum } from "../format/digits";
import { useThemeMode } from "../theme/mode";
import tokens from "../theme/tokens.json";

export type BulkBarProps = {
  count: number;
  actions: ReactNode;
  onClear: () => void;
};

export function BulkBar({ count, actions, onClear }: BulkBarProps) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  return (
    // ⛔ sticky on the region itself (RERP-3.69): on a child that fills it, it has nowhere to
    // stick. And the region is a direct child of the column that scrolls with the table — not
    // inside Space, which boxes each child to its own size (04-frontend.md).
    <div
      role="region"
      aria-label="کار گروهی"
      aria-live="polite"
      style={{
        position: "sticky",
        insetBlockEnd: `calc(${tokens.space["4"]}px + var(--rasam-bottom-nav, 0px))`,
        zIndex: tokens.layer["bulk-bar"],
      }}
    >
      {count > 0 && (
        <div
          className="rasam-bulk-bar"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: tokens.space["3"],
            marginBlockStart: tokens.space["3"],
            paddingBlock: tokens.space["2"],
            paddingInlineStart: tokens.space["4"],
            // The floating call button sits at the bar's end, on a phone and on a desktop alike:
            // room is left for it, or it covers «لغو انتخاب».
            paddingInlineEnd: tokens.layout.rail,
            borderRadius: tokens.radius.card,
            background: c["ink-900"],
            color: c["ink-0"],
            boxShadow: tokens.shadow[mode].raised,
          }}
        >
          <strong style={{ fontWeight: 600 }}>{faNum(count)} ردیف انتخاب شد</strong>
          <div style={{ display: "flex", flexWrap: "wrap", gap: tokens.space["2"], marginInlineStart: "auto" }}>
            {actions}
            <Button
              type="text"
              icon={<X size={tokens.icon.md} aria-hidden="true" />}
              onClick={onClear}
              style={{ color: c["ink-0"] }}
            >
              لغو انتخاب
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
