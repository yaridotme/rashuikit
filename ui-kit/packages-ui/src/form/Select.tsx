// Select and TreeSelect of the kit (RERP-3.72): the same as antd's, but the browser is told
// their search box is not a password box.
// @rc-component/select (1.10.1, under both) renders that box with autoComplete="new-password"
// and takes no prop to change it, so a form with a text box beside a searchable select looked
// like a sign-up to the browser and password managers, which offered passwords on the select
// (seen on «سمت تازه», RERP-3.71). Only `components.input` wins over that default: an element
// given there is cloned with its own props on top of the library's.
import { Select as AntSelect, TreeSelect as AntTreeSelect } from "antd";
import type { ComponentProps } from "react";

/** Props that keep the browser and the common password managers (1Password, LastPass,
 * Bitwarden, Dashlane) from autofilling a box. */
export const NO_AUTOFILL = {
  autoComplete: "off",
  "data-1p-ignore": "true",
  "data-lpignore": "true",
  "data-bwignore": "true",
  "data-form-type": "other",
} as const;

const SEARCH_INPUT = <input {...NO_AUTOFILL} />;

type Components = { input?: unknown; root?: unknown };

/** A caller's own `components` still win; only a missing `input` gets ours. */
function withSearchInput<P extends { components?: Components }>(props: P): P {
  return { ...props, components: { input: SEARCH_INPUT, ...props.components } };
}

function KitSelect(props: ComponentProps<typeof AntSelect>) {
  return <AntSelect {...withSearchInput(props)} />;
}

function KitTreeSelect(props: ComponentProps<typeof AntTreeSelect>) {
  return <AntTreeSelect {...withSearchInput(props)} />;
}

// The statics (Select.Option, TreeSelect.SHOW_PARENT…) and the generic call signatures stay
// antd's, so every existing use reads the same.
export const Select = Object.assign(KitSelect, AntSelect) as unknown as typeof AntSelect;
export const TreeSelect = Object.assign(KitTreeSelect, AntTreeSelect) as unknown as typeof AntTreeSelect;
