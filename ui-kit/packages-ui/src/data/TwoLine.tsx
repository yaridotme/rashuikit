// A cell of two lines (RERP-3.13): above, what the row is keyed by (a number, an extension —
// Persian digits, kept left-to-right so it reads like a phone number); below, who it is when
// the system knows them. A missing name leaves one line, ⛔ never a placeholder like «—».
import type { ReactNode } from "react";
import { faNum } from "../format/digits";
import tokens from "../theme/tokens.json";
import { useThemeMode } from "../theme/mode";

export type TwoLineProps = {
  /** The number or code; shown with Persian digits, left-to-right. */
  primary: string;
  /** The person's name, when known. */
  secondary?: ReactNode;
  /** Small text before the number, e.g. «داخلی». */
  prefix?: string;
  /** Under the line, e.g. a state tag for one of several targets. */
  extra?: ReactNode;
};

export function TwoLine({ primary, secondary, prefix, extra }: TwoLineProps) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  return (
    <span style={{ display: "flex", flexDirection: "column", justifyContent: "center", minInlineSize: 0, lineHeight: 1.35 }}>
      <span style={{ display: "flex", alignItems: "baseline", gap: tokens.space["1"], minInlineSize: 0, whiteSpace: "nowrap" }}>
        {prefix && <span style={{ color: c["ink-500"], fontSize: tokens.text.caption.size }}>{prefix}</span>}
        <span className="rasam-ltr" style={{ fontWeight: tokens.font.weight.label }}>
          {faNum(primary)}
        </span>
        {extra}
      </span>
      {secondary && (
        <span
          style={{
            color: c["ink-500"],
            fontSize: tokens.text.caption.size,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {secondary}
        </span>
      )}
    </span>
  );
}
