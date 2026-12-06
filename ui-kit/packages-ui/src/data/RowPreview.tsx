// The summary of one row beside the table (RERP-3.33): a click on a row opens it on the end
// side (the left in RTL), the table stays where it was — its filters, page and scroll — and a
// click on another row shows that one. No dimming of the table (mask off) so the next row is
// one click away; Esc or ✕ closes it. «صفحه کامل» goes to the row's own page.
import { Button, Drawer, Grid } from "antd";
import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import tokens from "../theme/tokens.json";

export type RowPreviewProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  /** Beside the title: a StatusTag… */
  tag?: ReactNode;
  /** «صفحه کامل»: the row's own page. */
  onOpenPage?: () => void;
  /** The actions on this row the person may do, under the summary. */
  actions?: ReactNode;
  children: ReactNode;
};

export function RowPreview({ open, onClose, title, tag, onOpenPage, actions, children }: RowPreviewProps) {
  const screens = Grid.useBreakpoint();
  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="left"
      size={screens.md ? 420 : "100%"}
      mask={false}
      focusable={{ trap: false }}
      title={
        <span style={{ display: "flex", alignItems: "center", gap: tokens.space["2"], flexWrap: "wrap", minWidth: 0 }}>
          <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>{title}</span>
          {tag}
        </span>
      }
      extra={
        onOpenPage && (
          <Button type="text" icon={<ExternalLink size={tokens.icon.md} aria-hidden="true" />} onClick={onOpenPage}>
            صفحه کامل
          </Button>
        )
      }
      footer={
        actions ? <div style={{ display: "flex", flexWrap: "wrap", gap: tokens.space["2"] }}>{actions}</div> : undefined
      }
    >
      {children}
    </Drawer>
  );
}
