// The grid itself (loaded on first use by DataGrid.tsx). AG Grid Community, right-to-left, Persian, in the brand's colours
// from tokens.json (the one source). ⛔ «Empty» and «could not load» are different things
// (04-standards/05-health.md): pass `error` and the grid says so instead of «nothing here».
import {
  AllCommunityModule,
  type ColDef,
  type GridApi,
  colorSchemeDark,
  colorSchemeLight,
  themeQuartz,
} from "ag-grid-community";
import { AgGridProvider, AgGridReact } from "ag-grid-react";
import { Button, Dropdown, type MenuProps } from "antd";
import { Eye } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import tokens from "../theme/tokens.json";
import { useThemeMode } from "../theme/mode";
import { useTouch } from "../theme/touch";
import { AG_GRID_FA } from "./locale";
import { densityHeight, useDensity } from "./prefs";

const modules = [AllCommunityModule];

// The «eye» column (RERP-3.19): only there while some columns do not fit.
const MORE = "__more";
const MORE_WIDTH = 56;
const DEFAULT_MIN = 120; // defaultColDef.minWidth below

/** The columns that fit in `width` in their order, each at its minWidth; the rest are hidden
 * from the end of the table (the left in RTL), and the eye column takes their place. */
function overflowing<T>(columns: ColDef<T>[], width: number): string[] {
  const shown = columns.filter((c) => !c.hide);
  const need = (c: ColDef<T>) => c.minWidth ?? c.width ?? DEFAULT_MIN;
  if (shown.reduce((sum, c) => sum + need(c), 0) <= width) return [];
  let used = MORE_WIDTH;
  const hidden: string[] = [];
  for (const c of shown) {
    used += need(c);
    if (used > width || hidden.length) hidden.push(String(c.colId ?? c.field));
  }
  return hidden;
}

// ⛔ The overlay is HTML: a message from the server must not become markup.
const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

function gridTheme(mode: "light" | "dark", rowHeight: number, touch: boolean) {
  const c = tokens.color[mode];
  return themeQuartz.withPart(mode === "dark" ? colorSchemeDark : colorSchemeLight).withParams({
    fontFamily: tokens.font.sans,
    fontSize: tokens.text.table.size,
    headerFontSize: tokens.text.caption.size,
    headerFontWeight: 600,
    accentColor: c["brand-500"],
    backgroundColor: c["ink-0"],
    foregroundColor: c["ink-900"],
    headerBackgroundColor: c["ink-50"],
    headerTextColor: c["ink-600"],
    borderColor: c["ink-100"],
    rowHoverColor: c["ink-50"],
    selectedRowBackgroundColor: c["brand-50"],
    wrapperBorderRadius: tokens.radius.card,
    // The row height is the person's density (RERP-3.33, prefs.ts) unless the page needs taller
    // rows (two-line cells); the header is a control's height.
    rowHeight,
    headerHeight: touch ? tokens.control["height-touch"] : tokens.control.height,
  });
}

/** One choice of the right-click menu of a row. Leave out what the person may not do. */
export type RowMenuItem = {
  key: string;
  label: string;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  onClick: () => void;
};

export type GridProps<T> = {
  rows: T[] | undefined;
  columns: ColDef<T>[];
  loading?: boolean;
  /** Set when loading failed: the grid shows it, ⛔ never an «empty» grid. */
  error?: string | null;
  height?: number | string;
  getRowId?: (row: T) => string;
  onRowClicked?: (row: T) => void;
  /** A click on a row (or Enter on it) shows its summary beside the table (RERP-3.33): the
   * page opens its RowPreview. Filters and the page stay as they are. */
  onRowPreview?: (row: T) => void;
  /** The id (getRowId) of the row whose summary is open: it stays lit. */
  previewId?: string | null;
  /** Given: a checkbox column (and «all» in the header) to pick rows for a group action. */
  onSelectionChanged?: (rows: T[]) => void;
  /** The picked rows' ids (getRowId), when the page holds them — e.g. «لغو انتخاب» of the
   * group-actions bar empties it and the ticks go too. */
  selectedIds?: string[];
  /** Right-click (or the menu key) on a row: these choices. An empty list = no menu. */
  rowMenu?: (row: T) => RowMenuItem[];
  /** Taller rows, e.g. 60 for two-line cells. */
  rowHeight?: number;
  /** The grid as tall as its rows (a paged table), instead of `height` with a scroll. */
  autoHeight?: boolean;
  /** Given: columns that do not fit the width are hidden from the end instead of a sideways
   * scroll, and an eye column at the end calls this with the row to show all of it (RERP-3.19).
   * ⛔ Each column needs a `colId` or `field`, and a `minWidth` that keeps its text whole. */
  onShowRow?: (row: T) => void;
};

type OpenMenu = { x: number; y: number; items: RowMenuItem[] };

export default function GridImpl<T>({
  rows,
  columns,
  loading,
  error,
  height = 480,
  getRowId,
  onRowClicked,
  onRowPreview,
  previewId,
  onSelectionChanged,
  selectedIds,
  rowMenu,
  rowHeight,
  autoHeight,
  onShowRow,
}: GridProps<T>) {
  const { mode } = useThemeMode();
  const touch = useTouch();
  const [density] = useDensity();
  const height_ = rowHeight ?? densityHeight(density, touch);
  const theme = useMemo(() => gridTheme(mode, height_, touch), [mode, height_, touch]);
  const lit = tokens.color[mode]["ink-100"];
  const [menu, setMenu] = useState<OpenMenu | null>(null);
  const openMenu = (row: T | undefined, x: number, y: number) => {
    const items = row && rowMenu ? rowMenu(row) : [];
    setMenu(items.length ? { x, y, items } : null);
  };
  const menuProps: MenuProps = {
    items: (menu?.items ?? []).map(({ key, label, icon, danger, disabled }) => ({ key, label, icon, danger, disabled })),
    onClick: ({ key }) => {
      const item = menu?.items.find((i) => i.key === key);
      setMenu(null);
      item?.onClick();
    },
  };
  const selectable = Boolean(onSelectionChanged);
  const rowSelection = useMemo(
    () =>
      selectable
        ? ({ mode: "multiRow", checkboxes: true, headerCheckbox: true, selectAll: "filtered" } as const)
        : undefined,
    [selectable],
  );
  // Columns that do not fit: measured on the grid's own box, again whenever it or the columns change.
  const box = useRef<HTMLDivElement>(null);
  const gridApi = useRef<GridApi<T> | null>(null);
  const fit = useCallback(() => {
    const api = gridApi.current;
    const el = box.current;
    if (!onShowRow || !api || !el || api.isDestroyed()) return;
    const hidden = overflowing(columns, el.clientWidth - 2); // the grid's 1px borders
    const ids = columns.filter((c) => !c.hide).map((c) => String(c.colId ?? c.field));
    api.setColumnsVisible(ids.filter((id) => !hidden.includes(id)), true);
    if (hidden.length) api.setColumnsVisible(hidden, false);
    api.setColumnsVisible([MORE], hidden.length > 0);
  }, [columns, onShowRow]);
  useEffect(() => {
    const el = box.current;
    if (!onShowRow || !el) return;
    fit();
    const watch = new ResizeObserver(() => fit());
    watch.observe(el);
    return () => watch.disconnect();
  }, [fit, onShowRow]);
  const columnDefs = useMemo<ColDef<T>[]>(
    () =>
      onShowRow
        ? [
            ...columns,
            {
              colId: MORE,
              headerName: "",
              width: MORE_WIDTH,
              minWidth: MORE_WIDTH,
              maxWidth: MORE_WIDTH,
              flex: 0,
              hide: true,
              sortable: false,
              filter: false,
              resizable: false,
              suppressMovable: true,
              cellStyle: { display: "flex", alignItems: "center", justifyContent: "center", paddingInline: 0 },
              cellRenderer: (p: { data?: T }) =>
                p.data ? (
                  <Button
                    type="text"
                    size="small"
                    aria-label="همه اطلاعات این ردیف"
                    title="همه اطلاعات"
                    icon={<Eye size={tokens.icon.md} />}
                    onClick={() => p.data && onShowRow(p.data)}
                  />
                ) : null,
            },
          ]
        : columns,
    [columns, onShowRow],
  );
  // The lit row follows the open summary.
  useEffect(() => {
    const api = gridApi.current;
    if (api && !api.isDestroyed()) api.redrawRows();
  }, [previewId]);
  // The page's picked ids win over the grid's ticks.
  useEffect(() => {
    const api = gridApi.current;
    if (!selectedIds || !getRowId || !api || api.isDestroyed()) return;
    const want = new Set(selectedIds);
    const differ: { node: import("ag-grid-community").IRowNode<T>; on: boolean }[] = [];
    api.forEachNode((n) => {
      const on = Boolean(n.data && want.has(getRowId(n.data)));
      if (Boolean(n.isSelected()) !== on) differ.push({ node: n, on });
    });
    for (const d of differ) d.node.setSelected(d.on);
  }, [selectedIds, getRowId]);
  const onClick = onRowPreview ?? onRowClicked;
  const overlay = error ? `<span role="alert">${escapeHtml(error)}</span>` : undefined;
  return (
    <AgGridProvider modules={modules}>
      <div ref={box} style={{ height: autoHeight ? undefined : height, width: "100%" }}>
        <AgGridReact<T>
          theme={theme}
          enableRtl
          localeText={AG_GRID_FA}
          rowData={error ? [] : rows}
          columnDefs={columnDefs}
          onGridReady={(e) => {
            gridApi.current = e.api;
            fit();
          }}
          // New column definitions bring back each column's own `hide`: measure again.
          onNewColumnsLoaded={() => fit()}
          loading={loading && !error}
          overlayNoRowsTemplate={overlay}
          getRowId={getRowId ? (p) => getRowId(p.data) : undefined}
          onRowClicked={onClick ? (e) => e.data && onClick(e.data) : undefined}
          getRowStyle={
            previewId && getRowId
              ? (p) => (p.data && getRowId(p.data) === previewId ? { background: lit } : undefined)
              : undefined
          }
          rowSelection={rowSelection}
          onSelectionChanged={onSelectionChanged ? (e) => onSelectionChanged(e.api.getSelectedRows()) : undefined}
          defaultColDef={{ sortable: true, resizable: true, filter: true, flex: 1, minWidth: 120 }}
          domLayout={autoHeight ? "autoHeight" : "normal"}
          preventDefaultOnContextMenu={Boolean(rowMenu)}
          onCellContextMenu={
            rowMenu
              ? (e) => {
                  const m = e.event as MouseEvent | null;
                  if (m) openMenu(e.data, m.clientX, m.clientY);
                }
              : undefined
          }
          // Keyboard: the menu key or Shift+F10 on a cell opens the same menu under it.
          onCellKeyDown={
            rowMenu || onRowPreview
              ? (e) => {
                  const k = e.event as KeyboardEvent | null;
                  // Enter on a row opens its summary, like a click.
                  if (k?.key === "Enter" && onRowPreview && e.data) {
                    onRowPreview(e.data);
                    return;
                  }
                  if (!rowMenu || !k || !(k.key === "ContextMenu" || (k.shiftKey && k.key === "F10"))) return;
                  k.preventDefault();
                  const cell = (k.target as HTMLElement).getBoundingClientRect();
                  openMenu(e.data, cell.left + cell.width / 2, cell.bottom);
                }
              : undefined
          }
        />
      </div>
      {menu && (
        <Dropdown
          open
          menu={menuProps}
          trigger={["contextMenu"]}
          onOpenChange={(o) => !o && setMenu(null)}
          getPopupContainer={() => document.body}
        >
          {/* ⚠️ `left`, not inset-inline-start: the mouse's clientX is measured from the
              physical left in RTL too. */}
          <span
            aria-hidden="true"
            style={{ position: "fixed", insetBlockStart: menu.y, left: menu.x, inlineSize: 1, blockSize: 1 }}
          />
        </Dropdown>
      )}
    </AgGridProvider>
  );
}
