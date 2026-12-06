// InputNumber of the kit (RERP-4.13): shows Persian digits and reads back whatever was typed —
// Persian, Arabic-Indic or Latin. Plain antd InputNumber with only a Persian formatter read a
// typed «۱۰» as empty and sent null ("must not be empty" from the server).
// ⛔ Display only: the value handed to the form stays a Latin number (04-standards digits rule).
import { InputNumber as AntInputNumber, type InputNumberProps } from "antd";
import { faNum, latinDigits } from "../format/digits";

/** Typed text → the number text antd parses: Latin digits, «٫» as the decimal point. */
export function parseNumberText(text: string | undefined): string {
  return latinDigits(text ?? "")
    .replace(/[٫،]/g, ".")
    .replace(/[^\d.-]/g, "");
}

/** Number → Persian digits, decimal point as «٫». */
export function formatNumberText(value: string | number | undefined): string {
  if (value === undefined || value === null || value === "") return "";
  return faNum(String(value)).replace(".", "٫");
}

export type { InputNumberProps };

export function InputNumber(props: InputNumberProps) {
  return <AntInputNumber formatter={formatNumberText} parser={parseNumberText} {...props} />;
}
