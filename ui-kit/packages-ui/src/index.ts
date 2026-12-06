// Rasam design kit on Ant Design: ⛔ the only place antd is imported (07-brand.md; lint rule
// in eslint.config.js). Apps take everything from here.

// All of antd — but the names below win: DatePicker is the Jalali one, InputNumber the Persian one,
// Select and TreeSelect the ones whose search box the browser does not take for a password box.
export * from "antd";
export * as Icons from "@ant-design/icons";
// Lucide (decision 007): the icons of the main panel; one SVG per icon, only those used are
// in the bundle. Prefer these for new screens; AntD's own stay inside AntD parts.
export * as Lucide from "lucide-react";
export type { LucideIcon, LucideProps } from "lucide-react";
export type { ColDef } from "ag-grid-community";

export { type CommentItem, type CommentPerson, Comments, type CommentsProps } from "./comments/Comments";
export {
  DASHBOARD_COLUMNS,
  type DashboardBox,
  DashboardGrid,
  type DashboardGridItem,
  type DashboardGridProps,
} from "./dashboard/DashboardGrid";
export { ACCESS_LABEL, type AccessLevel, AccessToggle, type AccessToggleProps } from "./data/AccessToggle";
export { Badge, type BadgeProps } from "./data/Badge";
export { BulkBar, type BulkBarProps } from "./data/BulkBar";
export { RowPreview, type RowPreviewProps } from "./data/RowPreview";
export { TableToolbar, type TableToolbarProps } from "./data/TableToolbar";
export {
  type ColumnChoice,
  DENSITIES,
  type Density,
  densityHeight,
  type GridColumns,
  useDensity,
  useGridColumns,
} from "./grid/prefs";
export {
  dateEditor,
  type InlineEditorContext,
  InlineField,
  type InlineFieldProps,
  type InlineOption,
  multiEditor,
  selectEditor,
  textEditor,
  useInlineOpen,
} from "./data/InlineField";
export { KpiCard, type KpiCardProps, type KpiTrend } from "./data/KpiCard";
export { type PageCrumb, PageHeader, type PageHeaderProps } from "./page/PageHeader";
export { DatePicker, jalali } from "./date/DatePicker";
export { InputNumber, type InputNumberProps } from "./form/InputNumber";
export { MoneyInput, type MoneyInputProps } from "./form/MoneyInput";
export { NO_AUTOFILL, Select, TreeSelect } from "./form/Select";
export type { Dayjs } from "dayjs";
export { formatDate, formatDateTime, formatTime } from "./format/dates";
export { faNum, latinDigits } from "./format/digits";
export { moneyDigits, moneyText } from "./format/money";
export { DataGrid, type DataGridProps } from "./grid/DataGrid";
export type { RowMenuItem } from "./grid/GridImpl";
export { AudioPlayer, type AudioPlayerProps } from "./data/AudioPlayer";
export { searchColumn } from "./data/ColumnSearch";
export { type Direction, DirectionMark, type DirectionMarkProps } from "./data/DirectionMark";
export { FilterButton, type FilterButtonProps, QuickFilter, type QuickFilterProps } from "./data/Filters";
export { StatusTag, type StatusTagProps, type StatusTone } from "./data/StatusTag";
export { DEFAULT_PAGE_SIZE, PAGE_SIZES, TablePager, type TablePagerProps } from "./data/TablePager";
export { TwoLine, type TwoLineProps } from "./data/TwoLine";
export { RasamProvider } from "./RasamProvider";
export {
  AppShell,
  type AppShellProps,
  type ShellCrumb,
  type ShellMenuItem,
  type ShellModule,
  type ShellBottomItem,
  type ShellUser,
} from "./shell/AppShell";
export {
  type CommandGroup,
  type CommandItem,
  CommandPalette,
  type CommandPaletteProps,
  isApple,
  Kbd,
  SearchTrigger,
  shortcutLabel,
} from "./shell/CommandPalette";
export { ShellFooter } from "./shell/ShellFooter";
export { BrandLogo } from "./shell/BrandLogo";
export { ThemeToggle } from "./shell/ThemeToggle";
export {
  currentMode,
  nextThemeChoice,
  setThemeChoice,
  THEME_BOOT_SCRIPT,
  type ThemeChoice,
  useThemeMode,
} from "./theme/mode";
export { type Mode, rasamTheme, tokens } from "./theme/theme";
export { useTouch } from "./theme/touch";
