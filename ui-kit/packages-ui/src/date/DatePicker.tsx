// The DatePicker of this ERP: antd's, on the Jalali calendar (jalaliConfig.ts).
// ⛔ Its value is a moment: send `value.toISOString()` (UTC) to the API, never the Jalali text.
import { DatePicker as AntdDatePicker } from "antd";
import type { Dayjs } from "dayjs";
import { jalaliGenerateConfig } from "./jalaliConfig";

export const DatePicker = AntdDatePicker.generatePicker<Dayjs>(jalaliGenerateConfig);
export { jalali } from "./jalaliConfig";
