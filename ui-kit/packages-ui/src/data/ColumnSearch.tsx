// Search in a column's header (RERP-3.13; in the header beside the title in RERP-3.18; a
// magnifier that opens the box in RERP-3.19, owner's wish). The grid does not filter: the text
// goes to the page (`onSearch`), which asks the server — the grid only holds one page of rows.
// Waits 400 ms after the last key so each key is not a request.
import type { ColDef } from "ag-grid-community";
import { Badge, Button, Input, type InputRef } from "antd";
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { latinDigits } from "../format/digits";
import tokens from "../theme/tokens.json";

// The box is read out as «جستجو در <title>»; `placeholder` is only the short hint inside it.
type Params = { placeholder?: string; initial?: string; onSearch: (text: string) => void };

function HeaderSearch({ displayName, placeholder = "جستجو", initial = "", onSearch }: Params & { displayName: string }) {
  const [text, setText] = useState(initial);
  const [open, setOpen] = useState(Boolean(initial));
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const input = useRef<InputRef>(null);
  const label = `جستجو در ${displayName}`;
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  const change = (value: string) => {
    setText(value);
    clearTimeout(timer.current);
    // Persian digits typed on a Persian keyboard search like Latin ones.
    timer.current = setTimeout(() => onSearch(latinDigits(value).trim()), value ? 400 : 0);
  };
  return (
    <span style={{ display: "flex", alignItems: "center", gap: tokens.space["1"], inlineSize: "100%", minInlineSize: 0 }}>
      {open ? (
        <Input
          ref={input}
          size="small"
          allowClear
          value={text}
          placeholder={`${placeholder} در ${displayName}`}
          aria-label={label}
          onChange={(e) => change(e.target.value)}
          // Empty and left (or Escape): back to the title and its magnifier.
          onBlur={() => !text && setOpen(false)}
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            if (text) change("");
            setOpen(false);
          }}
          style={{ inlineSize: "100%" }}
        />
      ) : (
        <>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{displayName}</span>
          {/* A dot while a search is on, so a closed search is not forgotten. */}
          <Badge dot={Boolean(text)} offset={[-4, 4]}>
            <Button
              type="text"
              size="small"
              aria-label={text ? `${label} — «${text}»` : label}
              title={label}
              icon={<Search size={tokens.icon.sm} />}
              onClick={() => setOpen(true)}
            />
          </Badge>
        </>
      )}
    </span>
  );
}

/** Spread into a column: `{ headerName: "از", ...searchColumn({ onSearch }) }`. A magnifier sits
 * beside the title and opens the box; the column is not sorted or filtered in the grid. */
export function searchColumn<T>(params: Params): Partial<ColDef<T>> {
  return {
    // The header's own ways are off so they do not fight the search: no sort on click, no drag
    // to move, and keys typed in the box stay in the box (arrows, Home/End, Escape). ⛔ Not by
    // stopping native events in the box: that also stops React's handlers, which run at the root.
    sortable: false,
    filter: false,
    suppressMovable: true,
    suppressHeaderKeyboardEvent: (p) => (p.event.target as HTMLElement | null)?.tagName === "INPUT",
    headerComponentParams: { innerHeaderComponent: HeaderSearch, innerHeaderComponentParams: params },
  };
}
