// The frame of the internal panel, after the main panel (RERP-3.5): a full-width top bar —
// the logo and where you are on the start side, search in the middle, the user, light/dark
// and sign-out on the end side — the two-tier side menu under it (SideNav, RERP-3.30), and a
// footer. Under 768px the menu becomes a drawer of every module, search an icon and the bar 64px
// (RERP-3.31), and a fixed bottom bar of four pages and «بیشتر» (the whole menu) comes under
// the page (RERP-3.34). The user opens a menu: the profile and sign-out. ⛔ Logical properties only; the first Tab is the skip
// link to <main id="main"> (BRAND.md, «دسترس‌پذیری»).
import { Breadcrumb, Button, Drawer, Dropdown, Grid, Layout, Typography } from "antd";
import { ChevronDown, LogOut, Menu as MenuIcon, MoreHorizontal, UserRound } from "lucide-react";
import { Badge } from "../data/Badge";
import { faNum } from "../format/digits";
import { type CSSProperties, type ReactNode, useState } from "react";
import tokens from "../theme/tokens.json";
import { useThemeMode } from "../theme/mode";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { ModulePages, type ShellMenuItem, type ShellModule, SideNav } from "./SideNav";

export type { ShellMenuItem, ShellModule };
export type ShellCrumb = { label: string; key?: string };
/** `detail`: the line under the name — the person's roles (RERP-3.31). */
export type ShellUser = { name: string; detail?: string; badge?: ReactNode };
/** One place of the phone's bottom bar: a page, with its live count. */
export type ShellBottomItem = { key: string; label: string; icon: ReactNode; count?: number };

export type AppShellProps = {
  /** The rail's modules, each with its pages (decision 036: the two-tier menu). */
  modules: ShellModule[];
  activeKey: string;
  onNavigate: (key: string) => void;
  /** Where the person is: home → … → this page. The last one is the page itself. */
  crumbs?: ShellCrumb[];
  /** The search box of the middle of the bar (the app owns what it searches). */
  search?: ReactNode;
  /** Shown instead of `search` on a phone: usually a button that opens it. */
  searchCompact?: ReactNode;
  /** Before the user: the notices bell (the app owns what it shows). */
  notices?: ReactNode;
  user: ShellUser;
  onProfile: () => void;
  onLogout: () => void;
  footer?: ReactNode;
  /** Under 768px: up to four pages in a fixed bar at the bottom, then «بیشتر» (decision 036;
   * owner, 2026-11-25). ⛔ Only pages the person may open; counts only from real data. */
  bottomNav?: ShellBottomItem[];
  children: ReactNode;
};

const HEADER = tokens.layout.header;
const HEADER_TOUCH = tokens.layout["header-touch"];
const BOTTOM = tokens.layout["bottom-nav"];
/** The bar and the phone's own bottom edge (the home line of an iPhone). */
const BOTTOM_SPACE = `calc(${BOTTOM}px + env(safe-area-inset-bottom, 0px))`;

function BottomNav({
  items,
  activeKey,
  onNavigate,
  onMore,
  moreOpen,
}: {
  items: ShellBottomItem[];
  activeKey: string;
  onNavigate: (key: string) => void;
  onMore: () => void;
  moreOpen: boolean;
}) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const onPage = items.some((i) => i.key === activeKey);
  const cell = (on: boolean) =>
    ({
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: tokens.space["1"],
      border: "none",
      background: "transparent",
      color: on ? c["brand-text"] : c["ink-600"],
      font: "inherit",
      fontSize: tokens.text.micro.size,
      lineHeight: `${tokens.text.micro.line}px`,
      fontWeight: on ? 700 : 500,
      textDecoration: "none",
      cursor: "pointer",
      position: "relative",
    }) as const;
  const mark = (on: boolean) =>
    on && (
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          insetBlockStart: 0,
          inlineSize: 32,
          blockSize: 3,
          borderEndStartRadius: 3,
          borderEndEndRadius: 3,
          background: c["brand-500"],
        }}
      />
    );
  return (
    <nav
      aria-label="میان‌برهای پایین"
      className="rasam-bottom-nav"
      style={{
        position: "fixed",
        insetInline: 0,
        insetBlockEnd: 0,
        zIndex: tokens.layer["bottom-nav"],
        display: "flex",
        blockSize: BOTTOM_SPACE,
        paddingBlockEnd: "env(safe-area-inset-bottom, 0px)",
        background: c["ink-0"],
        borderBlockStart: `1px solid ${c["ink-100"]}`,
      }}
    >
      {items.map((i) => {
        const on = i.key === activeKey;
        return (
          <a
            key={i.key}
            href={i.key}
            aria-current={on ? "page" : undefined}
            aria-label={i.count ? `${i.label}، ${faNum(i.count)} مورد` : i.label}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(i.key);
            }}
            style={cell(on)}
          >
            {mark(on)}
            <Badge count={i.count ?? 0} size="small" overflowCount={99}>
              <span style={{ display: "inline-flex", color: "inherit" }} aria-hidden="true">
                {i.icon}
              </span>
            </Badge>
            <span style={{ maxInlineSize: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {i.label}
            </span>
          </a>
        );
      })}
      <button
        type="button"
        onClick={onMore}
        aria-haspopup="dialog"
        aria-expanded={moreOpen}
        style={cell(!onPage)}
      >
        {mark(!onPage)}
        <MoreHorizontal size={tokens.icon.lg} aria-hidden="true" />
        <span>بیشتر</span>
      </button>
    </nav>
  );
}

/** A round tile with the first letter of the name, as in the main panel. */
function Initial({ name, size = 36 }: { name: string; size?: number }) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  return (
    <span
      aria-hidden="true"
      style={{
        inlineSize: size,
        blockSize: size,
        flexShrink: 0,
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        background: c["ink-900"],
        color: c["ink-0"],
        fontWeight: 600,
        fontSize: size * 0.4,
      }}
    >
      {(name.trim()[0] ?? "؟").toUpperCase()}
    </span>
  );
}

export function AppShell({
  modules,
  activeKey,
  onNavigate,
  crumbs = [],
  search,
  searchCompact,
  notices,
  user,
  onProfile,
  onLogout,
  footer,
  bottomNav,
  children,
}: AppShellProps) {
  const screens = Grid.useBreakpoint();
  const narrow = !screens.md;
  const wide = Boolean(screens.lg);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const bottom = narrow && Boolean(bottomNav?.length);
  const vars = {
    "--rasam-nav-hover": c["ink-100"],
    "--rasam-focus": c["brand-500"],
    "--rasam-field-hover": c["ink-400"],
    "--rasam-mid": `${tokens.motion.mid}s`,
    "--rasam-ease": tokens.motion.ease,
    // What fixed things at the bottom (the call button, the group-actions bar) stand above.
    "--rasam-bottom-nav": bottom ? BOTTOM_SPACE : "0px",
  } as CSSProperties;
  const here = crumbs[crumbs.length - 1]?.label;
  return (
    <Layout style={{ minHeight: "100vh", ...vars }}>
      <a className="rasam-skip" href="#main">
        <Button>پرش به محتوای اصلی</Button>
      </a>
      <Layout.Header
        style={{
          position: "sticky",
          insetBlockStart: 0,
          zIndex: tokens.layer.header,
          blockSize: narrow ? HEADER_TOUCH : HEADER,
          lineHeight: "normal",
          display: "flex",
          alignItems: "center",
          gap: narrow ? 8 : 16,
          paddingInline: narrow ? 8 : 24,
          background: c["ink-0"],
          borderBlockEnd: `1px solid ${c["ink-100"]}`,
        }}
      >
        {/* Start side: the logo, and where you are */}
        {narrow && (
          <Button
            type="text"
            aria-label="منو"
            icon={<MenuIcon size={tokens.icon.lg} aria-hidden="true" />}
            onClick={() => setOpen(true)}
          />
        )}
        <a
          href="/"
          aria-label="رفتن به خانه"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          style={{ display: "flex", alignItems: "center", flexShrink: 0 }}
        >
          {narrow ? <BrandLogo variant="mark" height={40} /> : <BrandLogo height={56} />}
        </a>
        {/* «Where you are» fades in afresh on each page (RERP-3.39). */}
        <div
          key={crumbs.map((cr) => cr.label).join("/")}
          className="rasam-fade-in"
          style={{
            minWidth: 0,
            flex: narrow ? 1 : "0 1 auto",
            maxInlineSize: wide ? 360 : narrow ? undefined : 220,
            paddingInlineStart: narrow ? 0 : 16,
            borderInlineStart: narrow ? "none" : `1px solid ${c["ink-200"]}`,
          }}
        >
          {narrow || !wide ? (
            <Typography.Text strong ellipsis={{ tooltip: here }} style={{ display: "block" }}>
              {here}
            </Typography.Text>
          ) : (
            <Breadcrumb
              aria-label="شما این‌جا هستید"
              items={crumbs.map((cr, i) => ({
                key: `${i}`,
                title:
                  cr.key && i < crumbs.length - 1 ? (
                    <a
                      href={cr.key}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(cr.key as string);
                      }}
                    >
                      {cr.label}
                    </a>
                  ) : (
                    <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{cr.label}</span>
                  ),
              }))}
              style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
            />
          )}
        </div>
        {/* Middle: search */}
        {!narrow && (
          <div style={{ flex: 1, display: "flex", justifyContent: "center", minWidth: 0 }}>
            <div style={{ inlineSize: "100%", maxInlineSize: 480 }}>{search}</div>
          </div>
        )}
        {/* End side: the user (opens the profile), light/dark, sign-out */}
        <div style={{ display: "flex", alignItems: "center", gap: tokens.space["1"], flexShrink: 0 }}>
          {narrow && searchCompact}
          {notices}
          <ThemeToggle />
          <Dropdown
            trigger={["click"]}
            placement="bottomLeft"
            menu={{
              items: [
                { key: "profile", label: "پروفایل من", icon: <UserRound size={tokens.icon.md} aria-hidden="true" /> },
                { type: "divider" },
                { key: "logout", label: "خروج از حساب کاربری", icon: <LogOut size={tokens.icon.md} aria-hidden="true" /> },
              ],
              onClick: ({ key }) => (key === "logout" ? onLogout() : onProfile()),
            }}
          >
            <button
              type="button"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              aria-label={`حساب من — ${user.name}${user.detail ? `، ${user.detail}` : ""}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: tokens.space["2"],
                minWidth: 0,
                padding: tokens.space["1"],
                border: "none",
                borderRadius: tokens.radius.button,
                background: hover ? c["ink-50"] : "transparent",
                transition: `background ${tokens.motion.fast}s ${tokens.motion.ease}`,
                color: "inherit",
                cursor: "pointer",
                font: "inherit",
                textAlign: "start",
              }}
            >
              <Initial name={user.name} size={narrow ? 32 : 36} />
              {wide && (
                <span style={{ display: "flex", flexDirection: "column", minWidth: 0, maxInlineSize: 200 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: tokens.space["1"], minWidth: 0 }}>
                    <Typography.Text strong ellipsis style={{ minWidth: 0 }}>
                      {user.name}
                    </Typography.Text>
                    {user.badge}
                  </span>
                  {user.detail && (
                    <Typography.Text type="secondary" ellipsis style={{ fontSize: tokens.text.caption.size }}>
                      {user.detail}
                    </Typography.Text>
                  )}
                </span>
              )}
              {!narrow && <ChevronDown size={tokens.icon.md} aria-hidden="true" style={{ color: c["ink-500"] }} />}
            </button>
          </Dropdown>
        </div>
      </Layout.Header>
      {/* hasSider: a row, the menu beside the page (antd lays a Layout without a Sider child
          out as a column). */}
      <Layout hasSider>
        {!narrow && (
          <SideNav
            modules={modules}
            activeKey={activeKey}
            onNavigate={onNavigate}
            pinnable={Boolean(screens.xl)}
            top={HEADER}
          />
        )}
        <Layout style={{ minWidth: 0, paddingBlockEnd: bottom ? BOTTOM_SPACE : undefined }}>
          <Layout.Content id="main" tabIndex={-1} style={{ padding: narrow ? 16 : 24, minWidth: 0 }}>
            {children}
          </Layout.Content>
          {footer && (
            <Layout.Footer
              style={{
                paddingBlock: tokens.space["4"],
                paddingInline: narrow ? 16 : 24,
                background: "transparent",
                borderBlockStart: `1px solid ${c["ink-100"]}`,
              }}
            >
              {footer}
            </Layout.Footer>
          )}
        </Layout>
      </Layout>
      {bottom && bottomNav && (
        <BottomNav
          items={bottomNav.slice(0, 4)}
          activeKey={activeKey}
          onNavigate={onNavigate}
          onMore={() => setOpen(true)}
          moreOpen={open}
        />
      )}
      <Drawer
        placement="right"
        open={narrow && open}
        onClose={() => setOpen(false)}
        title={<BrandLogo height={32} />}
        size={280}
        styles={{ body: { padding: tokens.space["2"], ...vars } }}
      >
        {/* Phone: every module one under another, each a heading over its pages. */}
        <nav aria-label="منو">
          {modules.map((m) => (
            <section key={m.key} style={{ marginBlockEnd: tokens.space["4"] }}>
              <h2
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: tokens.space["2"],
                  margin: 0,
                  paddingInline: tokens.space["3"],
                  paddingBlock: tokens.space["2"],
                  fontSize: tokens.text["heading-3"].size,
                  fontWeight: tokens.text["heading-3"].weight,
                  color: c["ink-900"],
                }}
              >
                <span style={{ display: "inline-flex", color: c["ink-600"] }}>{m.icon}</span>
                {m.label}
              </h2>
              <ModulePages
                module={m}
                activeKey={activeKey}
                onNavigate={(key) => {
                  setOpen(false);
                  onNavigate(key);
                }}
              />
            </section>
          ))}
        </nav>
      </Drawer>
    </Layout>
  );
}
