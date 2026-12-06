// A whole-amount money field (RERP-2.53): the value is the API's string of Latin digits ("" =
// empty), shown grouped with Persian digits. ⛔ No number type anywhere: a big rial amount
// must never pass through a float (01-money.md). Any digits typed are read back.
import { Input, type InputProps } from "antd";
import { moneyDigits, moneyText } from "../format/money";

export type MoneyInputProps = Omit<InputProps, "value" | "onChange"> & {
  value?: string;
  onChange?: (value: string) => void;
  /** The unit after the number, e.g. «ریال». */
  unit?: string;
};

export function MoneyInput({ value, onChange, unit, ...rest }: MoneyInputProps) {
  return (
    <Input
      inputMode="numeric"
      dir="ltr"
      {...rest}
      value={moneyText(value ?? "")}
      onChange={(e) => onChange?.(moneyDigits(e.target.value))}
      suffix={unit}
    />
  );
}
