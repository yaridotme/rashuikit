// One number at a glance (RERP-3.32, decision 036): a title, the big number in Persian
// digits, a line under it, the trend, and an optional progress bar. ⛔ Loading, could-not-load
// and nothing-yet are three different things (05-health.md) — each has its own look, never a
// «۰» that was not counted. ⛔ The trend says its word and shows its arrow; colour is never
// alone, and it is never brand red (red is the main action) — a drop the business dislikes is
// the warning tone.
import { Progress, Skeleton, Typography } from "antd";
import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";
import { faNum } from "../format/digits";
import { useThemeMode } from "../theme/mode";
import tokens from "../theme/tokens.json";

export type KpiTrend = {
  direction: "up" | "down" | "flat";
  /** The words: «۱۲٪ بیشتر از دیروز». */
  text: string;
  /** Is this direction good for the business? Up is not always good (unanswered calls). */
  good?: boolean;
};

export type KpiCardProps = {
  title: string;
  /** A number (shown in Persian digits) or ready text («۱۲٫۵ میلیون»). */
  value?: number | string | null;
  /** Under the number: «از ۴۲ تماس امروز». */
  sub?: ReactNode;
  icon?: ReactNode;
  trend?: KpiTrend;
  /** 0–100, with its words for the screen reader and the eye. */
  progress?: { percent: number; label: string };
  loading?: boolean;
  /** Set when loading failed: said instead of a number. */
  error?: string;
  /** Set when there is nothing to count yet (no extension, no data): said instead of «۰». */
  empty?: string;
  /** No frame of its own, inside a dashboard widget that already has one. */
  bare?: boolean;
  /** Smaller number, for several side by side in a narrow widget. */
  compact?: boolean;
};

/** 1284 → «۱٬۲۸۴»: thousands apart with the Persian separator. */
const grouped = (n: number) => faNum(n.toLocaleString("en-US").replace(/,/g, "٬"));

const TREND_ICON = { up: TrendingUp, down: TrendingDown, flat: Minus };

export function KpiCard({
  title,
  value,
  sub,
  icon,
  trend,
  progress,
  loading,
  error,
  empty,
  bare,
  compact,
}: KpiCardProps) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const big = compact ? tokens.text["display-2"] : tokens.text["display-1"];
  let body: ReactNode;
  if (loading) {
    body = <Skeleton.Input active size="small" style={{ inlineSize: 96 }} aria-label="در حال بار شدن" />;
  } else if (error) {
    body = <Typography.Text type="danger">{error}</Typography.Text>;
  } else if (empty) {
    body = <Typography.Text type="secondary">{empty}</Typography.Text>;
  } else {
    const tone =
      !trend || trend.direction === "flat" || trend.good === undefined
        ? { fg: c["neutral-700"], bg: c["neutral-50"] }
        : trend.good
          ? { fg: c["success-700"], bg: c["success-50"] }
          : { fg: c["warning-700"], bg: c["warning-50"] };
    const Arrow = trend ? TREND_ICON[trend.direction] : null;
    body = (
      <>
        <div
          style={{
            fontSize: big.size,
            lineHeight: `${big.line}px`,
            fontWeight: big.weight,
            color: c["ink-900"],
          }}
        >
          {typeof value === "number" ? grouped(value) : (value ?? "—")}
        </div>
        {(sub || trend) && (
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: tokens.space["2"] }}>
            {trend && Arrow && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: tokens.space["1"],
                  paddingInline: tokens.space["2"],
                  borderRadius: tokens.radius.pill,
                  background: tone.bg,
                  color: tone.fg,
                  fontSize: tokens.text.caption.size,
                  lineHeight: `${tokens.text.caption.line}px`,
                  fontWeight: 600,
                }}
              >
                <Arrow size={tokens.icon.sm} aria-hidden="true" />
                {trend.text}
              </span>
            )}
            {sub && (
              <span style={{ fontSize: tokens.text.caption.size, color: c["ink-500"] }}>{sub}</span>
            )}
          </div>
        )}
        {progress && (
          <Progress
            percent={Math.max(0, Math.min(100, progress.percent))}
            showInfo={false}
            size="small"
            aria-label={progress.label}
            strokeColor={c["info-500"]}
            railColor={c["ink-100"]}
            style={{ margin: 0 }}
          />
        )}
        {progress && <span style={{ fontSize: tokens.text.caption.size, color: c["ink-500"] }}>{progress.label}</span>}
      </>
    );
  }
  return (
    <section
      aria-label={title}
      aria-busy={loading || undefined}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: tokens.space["2"],
        minWidth: 0,
        ...(bare
          ? {}
          : {
              padding: tokens.space["4"],
              background: c["ink-0"],
              border: `1px solid ${c["ink-100"]}`,
              borderRadius: tokens.radius.card,
              boxShadow: tokens.shadow[mode].card,
            }),
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: tokens.space["2"] }}>
        <span
          style={{
            fontSize: tokens.text.caption.size,
            lineHeight: `${tokens.text.caption.line}px`,
            fontWeight: 600,
            color: c["ink-600"],
            minWidth: 0,
          }}
        >
          {title}
        </span>
        {icon && (
          <span aria-hidden="true" style={{ display: "inline-flex", color: c["ink-500"] }}>
            {icon}
          </span>
        )}
      </div>
      {body}
    </section>
  );
}
