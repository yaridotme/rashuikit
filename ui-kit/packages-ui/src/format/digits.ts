// Digits (brand: «عدد داخل جمله فارسی با رقم فارسی»; 04-standards/02-time.md rule 3).
// ⛔ Persian digits only at display time — data, API and exports keep Latin digits.
// ⛔ Codes, usernames, addresses and IPs stay Latin: the user copies them (wrap in .rasam-ltr).

const FA = "۰۱۲۳۴۵۶۷۸۹";
const FROM = /[۰-۹٠-٩]/g;

/** 1405 → «۱۴۰۵». Works on any text: only the digits change. */
export function faNum(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  return String(value).replace(/\d/g, (d) => FA[Number(d)] ?? d);
}

/** «۱۴۰۵» or «١٤٠٥» → «1405»: what a person typed, back to data. */
export function latinDigits(text: string): string {
  return text.replace(FROM, (d) => {
    const code = d.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}
