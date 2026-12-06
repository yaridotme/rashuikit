// The «داشبورد» grid (decision 024, RERP-2.28): widgets in boxes on 12 columns, dragged by
// their title and resized from their bottom corner while editing. react-grid-layout lives
// here only, so the apps never see it.
//
// ⛔ RTL: the library counts columns from the left. Positions here are logical — `x` from the
// inline start, the right in Persian — and are mirrored on the way in and out, inside an LTR
// box; each widget's own content is RTL again.
// ⛔ Phone (box narrower than AntD `sm`, 576px; decision 040: AntD breakpoints only): one
// column in the saved order, no editing — the boxes of a 12-column layout are too small to
// drag on a phone, and the saved layout is left untouched.
import { type ReactNode, useCallback, useMemo } from "react";
import ReactGridLayout, { type Layout, useContainerWidth, verticalCompactor } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import { Button, Card, Tooltip, theme } from "antd";
import { X, GripVertical } from "lucide-react";
import tokens from "../theme/tokens.json";
import { useThemeMode } from "../theme/mode";

export const DASHBOARD_COLUMNS = 12;

export type DashboardBox = { id: string; x: number; y: number; w: number; h: number };

export type DashboardGridItem = DashboardBox & {
  title: ReactNode;
  content: ReactNode;
  minW?: number;
  minH?: number;
};

export type DashboardGridProps = {
  items: DashboardGridItem[];
  /** Drag, resize and remove; off = only looking. */
  editing?: boolean;
  /** The boxes after a drag or a resize (logical positions). Only when something moved. */
  onChange?: (boxes: DashboardBox[]) => void;
  onRemove?: (id: string) => void;
  /** Height of one row in pixels. */
  rowHeight?: number;
};

const HANDLE = "rasam-widget-handle";

function same(a: DashboardBox[], b: DashboardBox[]): boolean {
  if (a.length !== b.length) return false;
  const byId = new Map(b.map((x) => [x.id, x]));
  return a.every((x) => {
    const y = byId.get(x.id);
    return y !== undefined && y.x === x.x && y.y === x.y && y.w === x.w && y.h === x.h;
  });
}

export function DashboardGrid({ items, editing = false, onChange, onRemove, rowHeight = tokens.control.height }: DashboardGridProps) {
  // Measured before the first paint: else the boxes are drawn for 1280px and slide into place.
  const { width, containerRef, mounted } = useContainerWidth({ measureBeforeMount: true });
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const { token } = theme.useToken();
  const narrow = mounted && width < token.screenSM;
  const cols = DASHBOARD_COLUMNS;

  const layout: Layout = useMemo(
    () =>
      items.map((it) => ({
        i: it.id,
        x: cols - it.x - it.w, // mirrored: logical start → the library's left
        y: it.y,
        w: it.w,
        h: it.h,
        minW: it.minW ?? 2,
        minH: it.minH ?? 2,
      })),
    [items, cols],
  );

  const boxes = useMemo(() => items.map(({ id, x, y, w, h }) => ({ id, x, y, w, h })), [items]);

  const changed = useCallback(
    (next: Layout) => {
      if (!onChange) return;
      const out = next.map((l) => ({ id: l.i, x: cols - l.x - l.w, y: l.y, w: l.w, h: l.h }));
      if (!same(out, boxes)) onChange(out);
    },
    [onChange, boxes, cols],
  );

  // `fill`: the card fills its grid box; on a phone it is as tall as its content instead.
  const frame = (it: DashboardGridItem, canEdit: boolean, fill = true) => (
    <Card
      size="small"
      style={{
        boxShadow: tokens.shadow[mode].card,
        ...(fill ? { blockSize: "100%", display: "flex", flexDirection: "column", overflow: "hidden" } : {}),
      }}
      styles={{ body: fill ? { flex: 1, minBlockSize: 0, overflow: "auto" } : undefined }}
      title={
        <span
          className={canEdit ? HANDLE : undefined}
          style={{ display: "flex", alignItems: "center", gap: tokens.space["2"], cursor: canEdit ? "grab" : undefined }}
        >
          {canEdit && <GripVertical size={tokens.icon.md} aria-hidden color={c["ink-400"]} />}
          {it.title}
        </span>
      }
      extra={
        canEdit && onRemove ? (
          <Tooltip title="برداشتن از داشبورد">
            <Button
              type="text"
              size="small"
              aria-label="برداشتن از داشبورد"
              icon={<X size={tokens.icon.md} aria-hidden />}
              onClick={() => onRemove(it.id)}
            />
          </Tooltip>
        ) : null
      }
    >
      {it.content}
    </Card>
  );

  const ordered = narrow ? [...items].sort((a, b) => a.y - b.y || a.x - b.x) : items;

  // One box always holds the measuring ref, so switching phone ↔ grid keeps measuring it.
  return (
    <div ref={containerRef} className="rasam-dashboard-grid">
      {narrow ? (
        <div style={{ display: "flex", flexDirection: "column", gap: tokens.space["3"] }}>
          {ordered.map((it) => (
            <div key={it.id}>
              {frame(it, false, false)}
            </div>
          ))}
        </div>
      ) : (
        mounted && (
          <div dir="ltr" style={{ ["--rasam-grid-placeholder" as string]: c["info-500"] }}>
            <ReactGridLayout
              width={width}
              layout={layout}
              gridConfig={{ cols, rowHeight, margin: [tokens.space["3"], tokens.space["3"]], containerPadding: [0, 0] }}
              dragConfig={{ enabled: editing, handle: `.${HANDLE}` }}
              resizeConfig={{ enabled: editing, handles: ["sw"] }}
              compactor={verticalCompactor}
              onLayoutChange={changed}
            >
              {items.map((it) => (
                <div key={it.id} dir="rtl">
                  {frame(it, editing)}
                </div>
              ))}
            </ReactGridLayout>
          </div>
        )
      )}
    </div>
  );
}
