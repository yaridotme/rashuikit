// Filters of a table (RERP-3.13): a few quick ones stay above the table (QuickFilter — a small
// set of choices side by side, e.g. a call's direction), the rest live in a window opened by
// one «فیلتر» button that counts how many are on. The page owns the values; the window only
// says «apply» or «clear», so nothing changes on the server while the person is still choosing.
import { Badge, Button, Modal, Segmented, Space } from "antd";
import { ListFilter } from "lucide-react";
import { type ReactNode, useState } from "react";
import { faNum } from "../format/digits";
import tokens from "../theme/tokens.json";

export type QuickFilterProps<V extends string> = {
  value: V | "";
  /** `count`: how many are in that choice, after the label in Persian digits («در انتظار (۷)»). */
  options: { value: V; label: ReactNode; count?: number }[];
  onChange: (value: V | "") => void;
  /** The label of «no filter»; the first choice. */
  allLabel?: string;
  "aria-label": string;
};

export function QuickFilter<V extends string>({
  value,
  options,
  onChange,
  allLabel = "همه",
  "aria-label": ariaLabel,
}: QuickFilterProps<V>) {
  return (
    <Segmented<string>
      aria-label={ariaLabel}
      value={value}
      onChange={(v) => onChange(v as V | "")}
      options={[
        { value: "", label: allLabel },
        ...options.map((o) => ({
          value: o.value,
          label:
            o.count === undefined ? (
              o.label
            ) : (
              <>
                {o.label} ({faNum(o.count)})
              </>
            ),
        })),
      ]}
    />
  );
}

export type FilterButtonProps = {
  /** How many filters in the window are on now (shown on the button). */
  active: number;
  /** The window opens: copy the page's values into the fields' draft. */
  onOpen?: () => void;
  /** «اعمال»: the page takes the draft. */
  onApply: () => void;
  /** «پاک کردن همه»: the page drops every filter of the window. */
  onClear: () => void;
  title?: string;
  children: ReactNode;
};

export function FilterButton({ active, onOpen, onApply, onClear, title = "فیلترها", children }: FilterButtonProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Badge count={active ? faNum(active) : 0} offset={[4, 0]}>
        <Button
          icon={<ListFilter size={tokens.icon.md} aria-hidden="true" />}
          onClick={() => {
            onOpen?.();
            setOpen(true);
          }}
          aria-label={active ? `فیلتر — ${faNum(active)} فیلتر روشن` : "فیلتر"}
        >
          فیلتر
        </Button>
      </Badge>
      <Modal
        open={open}
        title={title}
        onCancel={() => setOpen(false)}
        destroyOnHidden
        footer={
          <Space>
            <Button
              onClick={() => {
                onClear();
                setOpen(false);
              }}
            >
              پاک کردن همه
            </Button>
            <Button
              type="primary"
              onClick={() => {
                onApply();
                setOpen(false);
              }}
            >
              اعمال
            </Button>
          </Space>
        }
      >
        <Space orientation="vertical" size={tokens.space["4"]} style={{ inlineSize: "100%" }}>
          {children}
        </Space>
      </Modal>
    </>
  );
}
