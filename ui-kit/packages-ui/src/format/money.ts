// Money on screen (04-standards/01-money.md): ⛔ always from the API's string, never through a
// JS number (a float rounds large amounts silently). Thousands apart with «٬», Persian digits.
import { faNum, latinDigits } from "./digits";

/** "1250000" → «۱٬۲۵۰٬۰۰۰»; "-1250.5" → «-۱٬۲۵۰٫۵». Not a money string → as it came. */
export function moneyText(value: string | null | undefined): string {
  if (value === null || value === undefined || value === "") return "";
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(value);
  if (!m) return value;
  const [, sign, whole, frac] = m;
  const grouped = (whole ?? "").replace(/\B(?=(\d{3})+(?!\d))/g, "٬");
  return faNum(`${sign}${grouped}`) + (frac ? `٫${faNum(frac)}` : "");
}

/** What a person typed (any digits, separators) → the API's whole-number string; "" if none. */
export function moneyDigits(text: string): string {
  return latinDigits(text).replace(/\D/g, "").replace(/^0+(?=\d)/, "");
}
