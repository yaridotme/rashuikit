// Around every app, once: brand theme, right-to-left, Persian, antd's App context (message,
// modal, notification use the theme). ⛔ The only place the theme is applied (07-brand.md).
import { App as AntdApp, ConfigProvider } from "antd";
import faIR from "antd/locale/fa_IR";
import type { ReactNode } from "react";
import "./styles.css";
import { useThemeMode } from "./theme/mode";
import { useTouch } from "./theme/touch";
import { rasamTheme } from "./theme/theme";

// ⛔ No blur behind dialogs (BRAND.md; decision 036 rejected Stitch's blurred backdrop). antd
// has it off since 6.3, but saying so here keeps a later antd default from bringing it back.
const NO_BLUR = { mask: { blur: false } };
// A dialog keeps its title and buttons fixed; only the body scrolls (BRAND.md, «دسترس‌پذیری»;
// RERP-3.29). The 240px is the dialog's top gap, title and footer together.
const MODAL = { ...NO_BLUR, styles: { body: { maxBlockSize: "calc(100vh - 240px)", overflowY: "auto" as const } } };

export function RasamProvider({ children }: { children: ReactNode }) {
  const { mode } = useThemeMode();
  const touch = useTouch();
  return (
    <ConfigProvider direction="rtl" locale={faIR} theme={rasamTheme(mode, touch)} modal={MODAL} drawer={NO_BLUR}>
      <AntdApp>{children}</AntdApp>
    </ConfigProvider>
  );
}
