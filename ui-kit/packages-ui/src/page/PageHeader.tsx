// The head of every page (RERP-3.32, decision 036 item 9): the way back, the title with an
// optional tag beside it, one line of description, and the page's buttons. ⛔ At most one red
// (primary) button — it has its own slot, `primary`; every other button goes in `actions` and
// is a normal one. Under 768px the buttons go under the title and wrap.
//
// The path: the top bar already shows «where you are» in full on a wide screen (RERP-3.5), so
// the app passes `crumbs` only where the bar shows just the page name — the path is said once.
import { Breadcrumb, Button, type ButtonProps, Grid, Typography } from "antd";
import type { ReactNode } from "react";
import { useThemeMode } from "../theme/mode";
import tokens from "../theme/tokens.json";

export type PageCrumb = { label: string; key?: string };

export type PageHeaderProps = {
  title: ReactNode;
  /** Beside the title: a StatusTag, a count… */
  tag?: ReactNode;
  description?: ReactNode;
  /** The pages above this one (not this one): shown as a path over the title. */
  crumbs?: PageCrumb[];
  onNavigate?: (key: string) => void;
  /** The one main action of the page — the only red button on it. */
  primary?: Omit<ButtonProps, "type" | "danger"> & { label: ReactNode };
  /** Other buttons, normal or text ones. */
  actions?: ReactNode;
};

export function PageHeader({ title, tag, description, crumbs, onNavigate, primary, actions }: PageHeaderProps) {
  const screens = Grid.useBreakpoint();
  const narrow = !screens.md;
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const h = tokens.text["heading-1"];
  const buttons =
    primary || actions ? (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: tokens.space["2"],
          flexShrink: 0,
        }}
      >
        {actions}
        {primary &&
          (() => {
            const { label, ...rest } = primary;
            return (
              <Button type="primary" {...rest}>
                {label}
              </Button>
            );
          })()}
      </div>
    ) : null;
  return (
    <header style={{ marginBlockEnd: tokens.space["6"] }}>
      {crumbs && crumbs.length > 0 && (
        <Breadcrumb
          style={{ marginBlockEnd: tokens.space["1"], fontSize: tokens.text.caption.size }}
          items={crumbs.map((cr, i) => ({
            key: `${i}`,
            title:
              cr.key && onNavigate ? (
                <a
                  href={cr.key}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(cr.key as string);
                  }}
                >
                  {cr.label}
                </a>
              ) : (
                cr.label
              ),
          }))}
        />
      )}
      <div
        style={{
          display: "flex",
          flexDirection: narrow ? "column" : "row",
          alignItems: narrow ? "stretch" : "flex-start",
          justifyContent: "space-between",
          gap: narrow ? tokens.space["3"] : tokens.space["4"],
        }}
      >
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: tokens.space["2"] }}>
            <h1
              style={{
                margin: 0,
                minWidth: 0,
                fontSize: h.size,
                lineHeight: `${h.line}px`,
                fontWeight: h.weight,
                color: c["ink-900"],
                overflowWrap: "anywhere",
              }}
            >
              {title}
            </h1>
            {tag}
          </div>
          {description && (
            <Typography.Paragraph
              type="secondary"
              style={{ margin: 0, marginBlockStart: tokens.space["1"], fontSize: tokens.text.body.size }}
            >
              {description}
            </Typography.Paragraph>
          )}
        </div>
        {buttons}
      </div>
    </header>
  );
}
