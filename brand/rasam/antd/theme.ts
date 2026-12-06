// Rasam brand → Ant Design theme (lexa kit, brand layer AntD · task 5.32 · decisions/037).
// ⛔ No colour, size or shadow is written here: every value comes from tokens.json, the one
// source (a test of the kit refuses a colour literal in this file). A new brand value goes
// into tokens.json — light and dark both — and is mapped below.
// ⛔ This file lives in packages/ui: apps never import antd directly.
import { theme as antdTheme, type ThemeConfig } from "antd";
import tokens from "./tokens.json";

export type Mode = "light" | "dark";

type Algorithm = NonNullable<Exclude<ThemeConfig["algorithm"], unknown[]>>;
const keepBrandRed: Algorithm = (seed, map) => ({
  ...(map ?? antdTheme.defaultAlgorithm(seed)),
  colorPrimary: seed.colorPrimary,
  colorError: seed.colorError,
});

export function rasamTheme(mode: Mode): ThemeConfig {
  const c = tokens.color[mode];
  const s = tokens.shadow[mode];
  return {
    // ⚠️ antd's dark algorithm darkens the seed red (#e71d36 → #c71c31, measured with antd
    // 6.6.5); the brand keeps the button red in dark too, so the last step puts it back.
    algorithm:
      mode === "dark"
        ? [antdTheme.darkAlgorithm, keepBrandRed]
        : [antdTheme.defaultAlgorithm, keepBrandRed],
    token: {
      // Red only for the main action, the active state, errors and the logo.
      colorPrimary: c["brand-500"],
      colorPrimaryHover: c["brand-600"],
      colorPrimaryActive: c["brand-700"],
      colorPrimaryText: c["brand-text"],
      colorPrimaryTextHover: c["brand-text-hover"],
      colorError: c["brand-500"],
      colorErrorText: c["brand-text"],
      colorSuccess: c["success-500"],
      colorWarning: c["warning-500"],
      colorInfo: c["info-500"],
      // Charcoal neutrals: page ink-50, cards ink-0; the faintest text ink-500 (contrast ≥ 4.5).
      colorBgLayout: c["ink-50"],
      colorBgContainer: c["ink-0"],
      colorBgElevated: c["ink-0"],
      colorText: c["ink-900"],
      colorTextSecondary: c["ink-600"],
      colorTextTertiary: c["ink-500"],
      colorTextQuaternary: c["ink-500"],
      colorTextPlaceholder: c["ink-500"],
      colorBorder: c["ink-200"],
      colorBorderSecondary: c["ink-100"],
      colorFill: c["ink-100"],
      colorFillSecondary: c["ink-50"],
      fontFamily: tokens.font.sans,
      fontFamilyCode: tokens.font.mono,
      borderRadius: tokens.radius.control,
      borderRadiusSM: tokens.radius.control,
      borderRadiusLG: tokens.radius.card,
      controlHeight: tokens.control.height,
      controlHeightSM: tokens.control["height-sm"],
      lineWidthFocus: tokens.focus.ring,
      boxShadow: s.card,
      boxShadowSecondary: s.dialog,
      boxShadowTertiary: s.xs,
      motionDurationFast: `${tokens.motion.fast}s`,
      motionDurationMid: `${tokens.motion.mid}s`,
      motionDurationSlow: `${tokens.motion.slow}s`,
      motionEaseInOut: tokens.motion.ease,
      // Gradients, glass and glow are not the brand.
      wireframe: false,
    },
    components: {
      Button: {
        borderRadius: tokens.radius.button,
        borderRadiusSM: tokens.radius.button,
        fontWeight: tokens.font.weight.label,
        primaryShadow: "none",
        defaultShadow: "none",
        dangerShadow: "none",
      },
      Card: { borderRadiusLG: tokens.radius.card, boxShadowTertiary: s.card },
      Modal: { borderRadiusLG: tokens.radius.card, boxShadow: s.dialog },
      Typography: { titleMarginTop: 0, fontWeightStrong: tokens.font.weight.title },
      Layout: { bodyBg: c["ink-50"], headerBg: c["ink-0"], siderBg: c["ink-0"] },
      Table: { headerBg: c["ink-50"], borderColor: c["ink-100"] },
    },
  };
}

// For code outside antd (charts, canvas, the disabled opacity): the same one source.
export { tokens };
