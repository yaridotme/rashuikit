// A Jalali calendar for antd's pickers: @rc-component/picker's GenerateConfig, on OUR dayjs
// with jalaliday. ⚠️ Not a wrapper of the picker's own dayjs config: that one converts every
// date to its internal dayjs copy (getUDayjs), which silently drops the Jalali calendar.
import type { GenerateConfig } from "@rc-component/picker/generate";
import dayjs, { type Dayjs } from "dayjs";
import "dayjs/locale/fa";
import localeData from "dayjs/plugin/localeData";
import weekday from "dayjs/plugin/weekday";
import weekOfYear from "dayjs/plugin/weekOfYear";
import jalaliday from "jalaliday/dayjs";
import { faNum, latinDigits } from "../format/digits";

dayjs.extend(localeData);
dayjs.extend(weekday);
dayjs.extend(weekOfYear);
dayjs.extend(jalaliday);

type J = Dayjs & { calendar: (c: "jalali" | "gregory") => J };

/** Any moment, seen in the Jalali calendar with Persian names. */
export const jalali = (value?: Dayjs | Date | string | number): J =>
  (dayjs(value) as J).calendar("jalali").locale("fa") as J;

const j = (d: Dayjs): J => (d as J).calendar("jalali").locale("fa") as J;

// dayjs's «fa» locale names the Gregorian months (ژانویه…) even on the Jalali calendar: the
// picker showed «ژانویه ۱۴۰۵» over Farvardin's days. Month names are ours, in the format too.
const MONTHS = [
  "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
  "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند",
]; // fmt: skip

function formatJalali(d: J, format: string): string {
  const name = MONTHS[d.month()] ?? "";
  // MMMM / MMM → the Jalali name as a literal ([...] is dayjs's escape), before dayjs formats.
  const withNames = format.replace(/\[[^\]]*\]|MMMM|MMM/g, (t) => (t.startsWith("[") ? t : `[${name}]`));
  return faNum(d.format(withNames));
}

// Order of the fields a format asks for: «YYYY/MM/DD HH:mm» → [Y, M, D, H, m].
const FIELDS = /YYYY|MM|M|DD|D|HH|H|mm|m|ss|s/g;

function parseJalali(text: string, format: string): J | null {
  const want = format.match(FIELDS) ?? [];
  const got = latinDigits(text).match(/\d+/g) ?? [];
  if (want.length === 0 || got.length !== want.length) return null;
  let d = jalali().startOf("day") as J;
  const num: Record<string, number> = {};
  want.forEach((f, i) => (num[f[0] as string] = Number(got[i])));
  const [y, m, day] = [num.Y, num.M, num.D];
  if (y === undefined || m === undefined || day === undefined) return null;
  if (m < 1 || m > 12 || day < 1 || day > 31) return null;
  d = d.year(y).month(m - 1).date(day) as J;
  if (d.month() !== m - 1) return null; // 31 Esfand in a common year rolled over
  d = d.hour(num.H ?? 0).minute(num.m ?? 0).second(num.s ?? 0) as J;
  return d.isValid() ? d : null;
}

export const jalaliGenerateConfig: GenerateConfig<Dayjs> = {
  getNow: () => jalali(),
  getFixedDate: (text) => parseJalali(text, "YYYY-MM-DD") ?? jalali(),
  getEndDate: (d) => j(d).endOf("month"),
  getWeekDay: (d) => j(d).day(),
  getYear: (d) => j(d).year(),
  getMonth: (d) => j(d).month(),
  getDate: (d) => j(d).date(),
  getHour: (d) => j(d).hour(),
  getMinute: (d) => j(d).minute(),
  getSecond: (d) => j(d).second(),
  getMillisecond: (d) => j(d).millisecond(),
  addYear: (d, n) => j(d).add(n, "year"),
  addMonth: (d, n) => j(d).add(n, "month"),
  addDate: (d, n) => j(d).add(n, "day"),
  setYear: (d, v) => j(d).year(v),
  setMonth: (d, v) => j(d).month(v),
  setDate: (d, v) => j(d).date(v),
  setHour: (d, v) => j(d).hour(v),
  setMinute: (d, v) => j(d).minute(v),
  setSecond: (d, v) => j(d).second(v),
  setMillisecond: (d, v) => j(d).millisecond(v),
  isAfter: (a, b) => a.isAfter(b),
  isValidate: (d) => d.isValid(),
  locale: {
    getWeekFirstDay: () => 6, // the Persian week starts on Saturday
    getWeekFirstDate: (_l, d) => j(d).weekday(0),
    getWeek: (_l, d) => j(d).week(),
    getShortWeekDays: () => ["ی", "د", "س", "چ", "پ", "ج", "ش"],
    getShortMonths: () => MONTHS,
    format: (_l, d, f) => formatJalali(j(d), f),
    parse: (_l, text, formats) => {
      for (const f of formats) {
        const d = parseJalali(text, f);
        if (d) return d;
      }
      return null;
    },
  },
};
