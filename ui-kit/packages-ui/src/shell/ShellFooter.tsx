// The footer of every page (owner, RERP-3.5): copyright, the version, and the team that builds
// it. The version is a code, so it stays Latin (digits.ts). ⛔ No middle dot «·» next to Persian digits — it reads as a zero (07-brand.md): the parts
// are apart by space and a thin rule instead.
import { Grid, Typography } from "antd";
import tokens from "../theme/tokens.json";
import { useThemeMode } from "../theme/mode";

/** This year in the Jalali calendar, Persian digits (e.g. ۱۴۰۵). */
function jalaliYear(): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-arabext", { year: "numeric", timeZone: "Asia/Tehran" }).format(
    new Date(),
  );
}

export function ShellFooter({
  version,
  owner = "رسام تجارت راش",
  team = "yari.me",
  teamUrl = "https://yari.me",
}: {
  version: string;
  owner?: string;
  team?: string;
  teamUrl?: string;
}) {
  const { mode } = useThemeMode();
  // On a phone the parts stack, one per line: a rule there would start a line.
  const narrow = !Grid.useBreakpoint().md;
  const rule = narrow ? null : (
    <span aria-hidden="true" style={{ inlineSize: 1, blockSize: 12, background: tokens.color[mode]["ink-200"] }} />
  );
  return (
    <div
      role="contentinfo"
      style={{
        display: "flex",
        flexWrap: "wrap",
        flexDirection: narrow ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        columnGap: tokens.space["3"],
        rowGap: tokens.space["1"],
        fontSize: tokens.text.caption.size,
      }}
    >
      <Typography.Text type="secondary" style={{ fontSize: tokens.text.caption.size }}>
        © {jalaliYear()} {owner}؛ همه حقوق محفوظ است.
      </Typography.Text>
      {rule}
      <Typography.Text type="secondary" style={{ fontSize: tokens.text.caption.size }}>
        نسخه <span className="rasam-ltr">{version}</span>
      </Typography.Text>
      {rule}
      <Typography.Text type="secondary" style={{ fontSize: tokens.text.caption.size }}>
        طراحی و توسعه:{" "}
        <Typography.Link href={teamUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: tokens.text.caption.size }}>
          <span dir="ltr">{team}</span>
        </Typography.Link>
      </Typography.Text>
    </div>
  );
}
