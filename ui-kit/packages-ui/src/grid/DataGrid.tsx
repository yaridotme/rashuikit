// The data grid of this ERP: AG Grid Community, right-to-left, Persian, in the brand's colours
// from tokens.json. Loaded on first use — AG Grid is most of the bundle, and most pages have
// no grid. ⛔ «Empty» and «could not load» differ: pass `error` (04-standards/05-health.md).
import { Spin } from "antd";
import { lazy, Suspense } from "react";
import type { GridProps } from "./GridImpl";

const Grid = lazy(() => import("./GridImpl"));

export type DataGridProps<T> = GridProps<T>;

export function DataGrid<T>(props: DataGridProps<T>) {
  return (
    <Suspense
      fallback={
        <div style={{ height: props.height ?? 480, display: "grid", placeItems: "center" }}>
          <Spin />
        </div>
      }
    >
      {/* lazy() erases the generic; the props are the same type. */}
      <Grid {...(props as GridProps<unknown>)} />
    </Suspense>
  );
}
