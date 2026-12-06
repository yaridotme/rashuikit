import { Button, Tooltip } from "antd";
import { Monitor, Moon, Sun } from "lucide-react";
import { nextThemeChoice, setThemeChoice, useThemeMode } from "../theme/mode";
import tokens from "../theme/tokens.json";

const LABEL = { system: "مثل سیستم", light: "روشن", dark: "تیره" } as const;
const ICON = { system: Monitor, light: Sun, dark: Moon };

/** system → light → dark (as the main panel). The label says the mode now and the next one;
 *  an icon-only button: aria-label plus a real tooltip (BRAND.md). */
export function ThemeToggle() {
  const { choice } = useThemeMode();
  const next = nextThemeChoice(choice);
  const Icon = ICON[choice];
  const label = `حالت نمایش: ${LABEL[choice]} — برای ${LABEL[next]} بزنید`;
  return (
    <Tooltip title={label}>
      <Button
        type="text"
        aria-label={label}
        icon={<Icon size={tokens.icon.lg} aria-hidden="true" />}
        onClick={() => setThemeChoice(next)}
      />
    </Tooltip>
  );
}
