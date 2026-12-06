// Pages under a table (RERP-3.13): 15 rows by default, 25, 50 or 100 to choose. The server
// pages (the page asks for one page at a time); this only shows where you are and moves.
import { Pagination } from "antd";
import { faNum } from "../format/digits";

export const PAGE_SIZES = [15, 25, 50, 100] as const;
export const DEFAULT_PAGE_SIZE = PAGE_SIZES[0];

export type TablePagerProps = {
  /** 1-based. */
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number, pageSize: number) => void;
  /** The word after the count: «۱۲۳ تماس». */
  unit?: string;
};

export function TablePager({ page, pageSize, total, onChange, unit = "ردیف" }: TablePagerProps) {
  return (
    <Pagination
      current={page}
      pageSize={pageSize}
      total={total}
      // The size box in Persian digits too (antd writes «15 / صفحه» with Latin digits).
      showSizeChanger={{
        "aria-label": "تعداد ردیف در هر صفحه",
        labelRender: ({ value }) => `${faNum(String(value))} در صفحه`,
        optionRender: (o) => `${faNum(String(o.value))} در صفحه`,
      }}
      pageSizeOptions={PAGE_SIZES.map(String)}
      // A new page size starts from the first page: page 7 of 15 is not page 7 of 100.
      onChange={(p, size) => onChange(size !== pageSize ? 1 : p, size)}
      showTotal={(t) => `${faNum(t)} ${unit}`}
      itemRender={(n, type, original) => (type === "page" ? <a>{faNum(n)}</a> : original)}
      style={{ justifyContent: "flex-end" }}
    />
  );
}
