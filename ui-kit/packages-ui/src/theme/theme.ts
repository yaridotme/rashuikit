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
  // The dark algorithm also dims the link blue (#7dd3fc → #6db6d9); keep the token's own.
  colorLink: seed.colorLink,
});

/** `touch`: a phone or a coarse pointer — controls grow to 44px (decision 036: 40 on desktop). */
export function rasamTheme(mode: Mode, touch = false): ThemeConfig {
  const c = tokens.color[mode];
  const s = tokens.shadow[mode];
  const t = tokens.text;
  return {
    // ⚠️ antd's dark algorithm darkens the seed red (#e71d36 → #c71c31, measured with antd
    // 6.6.5); the brand keeps the button red in dark too, so the last step puts it back.
    algorithm:
      mode === "dark"
        ? [antdTheme.darkAlgorithm, keepBrandRed]
        : [antdTheme.defaultAlgorithm, keepBrandRed],
    token: {
      // Brand red only for the main action, the active state and the logo; errors and danger
      // have their own red (decision 036), and a state never shows by colour alone.
      colorPrimary: c["brand-500"],
      colorPrimaryHover: c["brand-600"],
      colorPrimaryActive: c["brand-700"],
      colorPrimaryText: c["brand-text"],
      colorPrimaryTextHover: c["brand-text-hover"],
      colorError: c["danger-500"],
      // Links in their own calm blue (RERP-3.57): red is only the main action, so a website or
      // a name link never competes with it; contrast ≥ 4.5 on cards in light and dark.
      colorLink: c["link"],
      colorLinkHover: c["link-hover"],
      colorLinkActive: c["link-hover"],
      colorErrorText: c["danger-700"],
      colorErrorBg: c["danger-50"],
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
      // The type scale (decision 036): body 14, caption 12, Title levels 1–5 = 28/22/18/16/14.
      fontSize: t.body.size,
      fontSizeSM: t.caption.size,
      fontSizeLG: t["heading-2"].size,
      fontSizeHeading1: t["display-1"].size,
      fontSizeHeading2: t["display-2"].size,
      fontSizeHeading3: t["heading-1"].size,
      fontSizeHeading4: t["heading-2"].size,
      fontSizeHeading5: t["heading-3"].size,
      fontFamilyCode: tokens.font.mono,
      borderRadius: tokens.radius.control,
      borderRadiusSM: tokens.radius.control,
      borderRadiusLG: tokens.radius.card,
      controlHeight: touch ? tokens.control["height-touch"] : tokens.control.height,
      controlHeightSM: tokens.control["height-sm"],
      controlHeightLG: tokens.control["height-touch"],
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
      // Buttons (decision 036, RERP-3.29): primary filled brand red (the one main action);
      // default a white surface with an ink-200 border; text/link «ghost» grey — the button a
      // row or card repeats is never red; danger its own red.
      Button: {
        borderRadius: tokens.radius.button,
        borderRadiusSM: tokens.radius.button,
        fontWeight: tokens.font.weight.label,
        primaryShadow: "none",
        defaultShadow: "none",
        dangerShadow: "none",
        defaultBg: c["ink-0"],
        defaultColor: c["ink-900"],
        defaultBorderColor: c["ink-200"],
        defaultHoverBg: c["ink-50"],
        defaultHoverColor: c["ink-900"],
        defaultHoverBorderColor: c["ink-400"],
        defaultActiveBg: c["ink-100"],
        defaultActiveColor: c["ink-900"],
        defaultActiveBorderColor: c["ink-400"],
        textTextColor: c["ink-600"],
        textTextHoverColor: c["ink-900"],
        textHoverBg: c["ink-100"],
      },
      // Fields: ink-200 border, ink-400 on hover, brand red with a soft red ring on focus.
      Input: {
        hoverBorderColor: c["ink-400"],
        activeBorderColor: c["brand-500"],
        activeShadow: `0 0 0 2px ${c["brand-50"]}`,
      },
      InputNumber: {
        hoverBorderColor: c["ink-400"],
        activeBorderColor: c["brand-500"],
        activeShadow: `0 0 0 2px ${c["brand-50"]}`,
      },
      Select: {
        hoverBorderColor: c["ink-400"],
        activeBorderColor: c["brand-500"],
        activeOutlineColor: c["brand-50"],
        optionSelectedBg: c["brand-50"],
      },
      DatePicker: {
        hoverBorderColor: c["ink-400"],
        activeBorderColor: c["brand-500"],
        activeShadow: `0 0 0 2px ${c["brand-50"]}`,
      },
      // Line tabs (sub-pages): a red bar under the active one; the rest ink.
      Tabs: {
        inkBarColor: c["brand-500"],
        itemColor: c["ink-600"],
        itemHoverColor: c["ink-900"],
        itemSelectedColor: c["ink-900"],
        itemActiveColor: c["ink-900"],
        titleFontSize: t.body.size,
      },
      // Pill tabs / quick filters: a sunken ink-100 track, the chosen one a raised white pill.
      Segmented: {
        trackBg: c["ink-100"],
        itemColor: c["ink-600"],
        itemHoverColor: c["ink-900"],
        itemHoverBg: c["ink-50"],
        itemSelectedBg: c["ink-0"],
        itemSelectedColor: c["ink-900"],
        borderRadius: tokens.radius.button,
        borderRadiusSM: tokens.radius.control,
      },
      Card: {
        borderRadiusLG: tokens.radius.card,
        boxShadowTertiary: s.card,
        colorBorderSecondary: c["ink-100"],
        headerFontSize: t["heading-2"].size,
      },
      Modal: {
        borderRadiusLG: tokens.radius.card,
        boxShadow: s.dialog,
        titleFontSize: t["heading-2"].size,
        contentBg: c["ink-0"],
        headerBg: c["ink-0"],
        footerBg: c["ink-0"],
      },
      Drawer: { colorBgElevated: c["ink-0"] },
      Tag: { borderRadiusSM: tokens.radius.pill, defaultBg: c["ink-50"], defaultColor: c["ink-700"] },
      Typography: { titleMarginTop: 0, fontWeightStrong: tokens.font.weight.title },
      Layout: { bodyBg: c["ink-50"], headerBg: c["ink-0"], siderBg: c["ink-0"] },
      Table: { headerBg: c["ink-50"], borderColor: c["ink-100"] },
    },
  };
}

// For code outside antd (charts, canvas, the disabled opacity): the same one source.
export { tokens };
