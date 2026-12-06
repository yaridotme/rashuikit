// The bar over every table (RERP-3.33), always in the same order: search on the start side;
// on the end side the page's filters, «ستون‌ها», density and export. A part shows only when the
// page gives it — a table with no export has no export button.
import { Button, Checkbox, Dropdown, Grid, Input, Segmented, Tooltip } from "antd";
import { Columns3, Download, Rows2, Rows3, Rows4, Search } from "lucide-react";
import type { ReactNode } from "react";
import { DENSITIES, type ColumnChoice, type Density, useDensity } from "../grid/prefs";
import tokens from "../theme/tokens.json";

export type TableToolbarProps = {
  search?: { value: string; onChange: (v: string) => void; placeholder?: string };
  /** The page's filters: a FilterButton, a QuickFilter… */
  filters?: ReactNode;
  /** From useGridColumns: the person picks which to see. */
  columns?: { choices: ColumnChoice[]; toggle: (id: string) => void; reset: () => void };
  /** The density choice; off for a table whose rows must stay tall (two-line cells). */
  density?: boolean;
  onExport?: () => void;
  exporting?: boolean;
  /** Anything else of the page, before the standard parts. */
  extra?: ReactNode;
};

const DENSITY_ICON: Record<Density, ReactNode> = {
  compact: <Rows4 size={tokens.icon.md} aria-hidden="true" />,
  normal: <Rows3 size={tokens.icon.md} aria-hidden="true" />,
  comfortable: <Rows2 size={tokens.icon.md} aria-hidden="true" />,
};

export function TableToolbar({ search, filters, columns, density = true, onExport, exporting, extra }: TableToolbarProps) {
  const [d, setD] = useDensity();
  const screens = Grid.useBreakpoint();
  const narrow = !screens.md;
  return (
    <div
      role="toolbar"
      aria-label="ابزار جدول"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: tokens.space["2"],
        marginBlockEnd: tokens.space["3"],
      }}
    >
      {search && (
        <Input
          allowClear
          value={search.value}
          onChange={(e) => search.onChange(e.target.value)}
          placeholder={search.placeholder ?? "جستجو در جدول…"}
          aria-label={search.placeholder ?? "جستجو در جدول"}
          prefix={<Search size={tokens.icon.md} aria-hidden="true" />}
          style={{ inlineSize: narrow ? "100%" : 280 }}
        />
      )}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: tokens.space["2"],
          marginInlineStart: "auto",
        }}
      >
        {extra}
        {filters}
        {columns && (
          <Dropdown
            trigger={["click"]}
            popupRender={() => (
              <div
                className="ant-dropdown-menu"
                style={{ padding: tokens.space["2"], display: "flex", flexDirection: "column", gap: tokens.space["1"] }}
              >
                {columns.choices.map((ch) => (
                  <Checkbox key={ch.id} checked={ch.visible} onChange={() => columns.toggle(ch.id)}>
                    {ch.label}
                  </Checkbox>
                ))}
                <Button type="link" size="small" onClick={columns.reset} style={{ alignSelf: "flex-start" }}>
                  نمایش همه ستون‌ها
                </Button>
              </div>
            )}
          >
            <Button icon={<Columns3 size={tokens.icon.md} aria-hidden="true" />}>ستون‌ها</Button>
          </Dropdown>
        )}
        {density && (
          <Segmented<Density>
            aria-label="تراکم ردیف‌ها"
            value={d}
            onChange={setD}
            options={DENSITIES.map((o) => ({
              value: o.value,
              label: (
                <Tooltip title={o.label}>
                  <span style={{ display: "inline-flex", alignItems: "center" }} aria-label={o.label}>
                    {DENSITY_ICON[o.value]}
                  </span>
                </Tooltip>
              ),
            }))}
          />
        )}
        {onExport && (
          <Button icon={<Download size={tokens.icon.md} aria-hidden="true" />} onClick={onExport} loading={exporting}>
            خروجی Excel
          </Button>
        )}
      </div>
    </div>
  );
}
