import horizontal from "../assets/brand/rasam-logo-horizontal.svg";
import horizontalWhite from "../assets/brand/rasam-logo-horizontal-white.svg";
import mark from "../assets/brand/rasam-mark.svg";
import vertical from "../assets/brand/rasam-logo-vertical.svg";
import verticalWhite from "../assets/brand/rasam-logo-vertical-white.svg";
import { useThemeMode } from "../theme/mode";

type Variant = "horizontal" | "vertical" | "mark";

/** The Rasam logo; the all-white one in dark mode (BRAND.md, «حالت تیره»). `vertical` is the
 *  stacked one of the sign-in page (as in the main panel); `mark` the sign alone. */
export function BrandLogo({
  variant,
  compact = false,
  height = 32,
}: {
  variant?: Variant;
  /** @deprecated use variant="mark" */
  compact?: boolean;
  height?: number;
}) {
  const { mode } = useThemeMode();
  const v: Variant = variant ?? (compact ? "mark" : "horizontal");
  const dark = mode === "dark";
  const src = v === "mark" ? mark : v === "vertical" ? (dark ? verticalWhite : vertical) : dark ? horizontalWhite : horizontal;
  return <img src={src} alt="رسام تجارت راش" height={height} style={{ display: "block", height, width: "auto" }} />;
}
