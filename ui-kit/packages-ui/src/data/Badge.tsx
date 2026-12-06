// antd's Badge with Persian digits (RERP-3.24; brand: digits in Persian text are Persian,
// 07-brand.md). A numeric count is shown as «۳», and past `overflowCount` as «۹۹+». Zero stays
// hidden as in antd (unless `showZero`). Replaces antd's own export in index.ts, so every app's
// Badge gets it; Badge.Ribbon is antd's.
import { Badge as AntBadge, type BadgeProps } from "antd";
import { faNum } from "../format/digits";

function PersianBadge({ count, overflowCount = 99, showZero, ...rest }: BadgeProps) {
  let shown = count;
  if (typeof count === "number" && (count > 0 || (count === 0 && showZero))) {
    shown = faNum(count > overflowCount ? `${overflowCount}+` : count);
  }
  return <AntBadge count={shown} overflowCount={overflowCount} showZero={showZero} {...rest} />;
}

export const Badge = Object.assign(PersianBadge, { Ribbon: AntBadge.Ribbon });
export type { BadgeProps };
