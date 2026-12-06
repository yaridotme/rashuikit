// Edit one field where it is shown (RERP-3.48, owner 1405-09-07): a record's page is a card to
// read, and whoever may change a field double-clicks it — or taps the small pencil beside it,
// since a double tap on a phone zooms and a double click is not something anyone can see.
// ⛔ Only Enter or ✓ saves; Esc, ✕ or a click anywhere outside throws the draft away, so
// nothing changes by accident. A value that did not change is not sent. While saving the
// editor is locked; a refusal stays open with the server's message under the field.
// Without `canEdit` the field is plain text: no pencil, a double click does nothing.
import { Button, Input as AntInput, Space } from "antd";
import { Select } from "../form/Select";
import type { Dayjs } from "dayjs";
import { Check, Pencil, X } from "lucide-react";
import { type CSSProperties, type ReactNode, useEffect, useEffectEvent, useRef, useState } from "react";
import { DatePicker } from "../date/DatePicker";
import { useThemeMode } from "../theme/mode";
import tokens from "../theme/tokens.json";
import { useTouch } from "../theme/touch";

/** What an editor gets: the draft, a way to change it, and the field's state. */
export type InlineEditorContext<V> = {
  value: V;
  onChange: (value: V) => void;
  /** Save now — e.g. the Enter of a text input. */
  commit: () => void;
  /** Tell the field a dropdown is open, so its Enter and Esc go to the dropdown. */
  onOpenChange: (open: boolean) => void;
  disabled: boolean;
  status?: "error";
  /** The field's name, for screen readers. */
  label: string;
};

export type InlineFieldProps<V> = {
  /** The stored value; the draft starts from it each time. */
  value: V;
  /** What the card shows; empty shows «—». */
  display?: ReactNode;
  /** The field's name, read by screen readers on the pencil and the editor. */
  label: string;
  /** Whether this person may change it (the server checks again). */
  canEdit?: boolean;
  /** The editor, e.g. `textEditor()` or `selectEditor({ options })`. */
  editor: (ctx: InlineEditorContext<V>) => ReactNode;
  /** Saves the draft; a rejection keeps the editor open with `errorText(error)` under it. */
  onSave: (value: V) => Promise<unknown>;
  errorText?: (error: unknown) => string;
  /** When two values are the same (default: same JSON). */
  equals?: (a: V, b: V) => boolean;
  /** Width of the editor; the default fills the line. */
  editorWidth?: CSSProperties["inlineSize"];
};

const sameJson = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const errorMessage = (e: unknown) => (e instanceof Error && e.message ? e.message : "ذخیره نشد.");

export function InlineField<V>({
  value,
  display,
  label,
  canEdit = false,
  editor,
  onSave,
  errorText = errorMessage,
  equals = sameJson,
  editorWidth = "100%",
}: InlineFieldProps<V>) {
  const { mode } = useThemeMode();
  const c = tokens.color[mode];
  const touch = useTouch();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<V>(value);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();
  const [popupOpen, setPopupOpen] = useState(false);
  const popupAtKey = useRef(false);
  const pressInside = useRef(false);
  const pencil = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);

  const start = () => {
    if (!canEdit) return;
    window.getSelection()?.removeAllRanges(); // the double click selected a word
    startedAt.current = Date.now();
    setDraft(value);
    setError(undefined);
    setPopupOpen(false);
    setEditing(true);
  };
  const stop = () => {
    setEditing(false);
    setError(undefined);
    setPopupOpen(false);
  };
  /** `focusBack`: after Esc or ✕ the keyboard returns to the pencil; after a click outside it
   *  stays where the person clicked. */
  const cancel = (focusBack = true) => {
    if (saving) return;
    stop();
    if (focusBack) requestAnimationFrame(() => pencil.current?.focus());
  };
  const commit = () => {
    if (saving) return;
    const next = draft;
    if (equals(next, value)) {
      stop();
      return;
    }
    setSaving(true);
    setError(undefined);
    onSave(next).then(
      () => {
        setSaving(false);
        stop();
      },
      (e: unknown) => {
        setSaving(false);
        setError(errorText(e));
      },
    );
  };

  // The editor was locked while saving and lost the focus: give it back on a refusal, so Esc
  // and Enter work again.
  useEffect(() => {
    if (error) box.current?.querySelector<HTMLElement>("input")?.focus();
  }, [error]);
  // A choice picked with the mouse in a dropdown (a date, an option) can leave the focus on the
  // page: when the dropdown closes it comes back to the editor, so the next Enter saves.
  useEffect(() => {
    if (!editing || popupOpen) return;
    const el = box.current;
    if (el && !el.contains(document.activeElement)) el.querySelector<HTMLElement>("input")?.focus();
  }, [editing, popupOpen]);

  // A click outside cancels. React events bubble through portals, so a press on an open
  // dropdown (rendered at the end of <body>) still counts as inside: the wrapper marks it
  // before this listener on the document runs.
  const onOutside = useEffectEvent(() => {
    if (!pressInside.current) cancel(false);
    pressInside.current = false;
  });
  useEffect(() => {
    if (!editing) return;
    const onDown = () => onOutside();
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [editing]);

  if (!editing) {
    const empty = display === undefined || display === null || display === false || display === "";
    return (
      <span
        className={`rasam-inline${canEdit ? " rasam-inline-editable" : ""}${touch ? " rasam-inline-touch" : ""}`}
        onDoubleClick={canEdit ? start : undefined}
        title={canEdit && !touch ? "برای ویرایش دوبار کلیک کنید" : undefined}
        style={
          {
            "--rasam-inline-hover": c["ink-50"],
            display: "inline-flex",
            alignItems: "center",
            gap: tokens.space["1"],
            maxInlineSize: "100%",
            minInlineSize: 0,
            borderRadius: tokens.radius.control,
            paddingInline: canEdit ? tokens.space["1"] : 0,
            marginInline: canEdit ? -tokens.space["1"] : 0,
          } as CSSProperties
        }
      >
        <span style={{ minInlineSize: 0, overflowWrap: "anywhere", color: empty ? c["ink-500"] : undefined }}>
          {empty ? "—" : display}
        </span>
        {canEdit && (
          <Button
            ref={pencil}
            className="rasam-inline-pencil"
            type="text"
            size="small"
            aria-label={`ویرایش ${label}`}
            icon={<Pencil size={tokens.icon.sm} aria-hidden />}
            onClick={start}
          />
        )}
      </span>
    );
  }

  const ctx: InlineEditorContext<V> = {
    value: draft,
    onChange: (v) => {
      setDraft(v);
      setError(undefined);
    },
    commit,
    onOpenChange: setPopupOpen,
    disabled: saving,
    status: error ? "error" : undefined,
    label,
  };
  return (
    <div
      ref={box}
      className="rasam-inline-editing"
      style={{ inlineSize: editorWidth, maxInlineSize: "100%" }}
      onMouseDown={() => {
        pressInside.current = true;
      }}
      // A double click on the pencil: the first click opened the editor, the second must not
      // land on it (it would close the list that just opened).
      onMouseDownCapture={(e) => {
        if (e.detail > 1 && Date.now() - startedAt.current < 600) {
          // Stopped here, it never reaches the document's listener either.
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      // Whether a dropdown was open is read before the dropdown handles the key and closes.
      onKeyDownCapture={() => {
        popupAtKey.current = popupOpen;
      }}
      onKeyDown={(e) => {
        if (popupAtKey.current) return;
        if (e.key === "Escape") {
          e.preventDefault();
          cancel();
        } else if (e.key === "Enter" && !e.nativeEvent.isComposing) {
          e.preventDefault();
          commit();
        }
      }}
    >
      <Space.Compact block>
        <div style={{ flex: "1 1 auto", minInlineSize: 0, display: "flex" }}>{editor(ctx)}</div>
        <Button
          aria-label={`ذخیره ${label}`}
          icon={<Check size={tokens.icon.md} aria-hidden />}
          loading={saving}
          onClick={commit}
        />
        <Button aria-label="انصراف" icon={<X size={tokens.icon.md} aria-hidden />} disabled={saving} onClick={() => cancel()} />
      </Space.Compact>
      {error && (
        <div role="alert" style={{ color: c["danger-700"], fontSize: tokens.text.caption.size, marginBlockStart: tokens.space["1"] }}>
          {error}
        </div>
      )}
    </div>
  );
}

// —— Ready editors ————————————————————————————————————————————————————————————————

/** A line of text. `ltr` for codes and usernames. */
export function textEditor(opts: { ltr?: boolean; placeholder?: string; maxLength?: number } = {}) {
  return function TextEditor(ctx: InlineEditorContext<string>) {
    return <InlineInput ctx={ctx} {...opts} />;
  };
}

function InlineInput({
  ctx,
  ltr,
  placeholder,
  maxLength,
}: { ctx: InlineEditorContext<string>; ltr?: boolean; placeholder?: string; maxLength?: number }) {
  return (
    // antd's Input, without Form: Enter is handled by the field.
    <AntInput
      autoFocus
      value={ctx.value}
      onChange={(e) => ctx.onChange(e.target.value)}
      disabled={ctx.disabled}
      status={ctx.status}
      aria-label={ctx.label}
      placeholder={placeholder}
      maxLength={maxLength}
      dir={ltr ? "ltr" : undefined}
      onFocus={(e) => e.target.select()}
    />
  );
}

export type InlineOption<T> = { value: T; label: ReactNode; disabled?: boolean };

/** One choice from a list; `allowClear` lets it be emptied (null). It opens with the editor. */
export function selectEditor<T extends string | number>(opts: {
  options: InlineOption<T>[];
  allowClear?: boolean;
  placeholder?: string;
  showSearch?: boolean;
}) {
  return function SelectEditor(ctx: InlineEditorContext<T | null>) {
    return <InlineSelect ctx={ctx} {...opts} />;
  };
}

/** For an editor with a dropdown of its own (a picker of the app): open from the start, and
 *  the field knows when it is open, so Enter and Esc go to the dropdown first. Spread the
 *  result on the dropdown: `<Picker {...useInlineOpen(ctx)} />`. */
export function useInlineOpen(ctx: Pick<InlineEditorContext<unknown>, "onOpenChange">) {
  const [open, setOpen] = useState(true);
  const report = ctx.onOpenChange;
  useEffect(() => report(true), [report]);
  return {
    open,
    onOpenChange: (o: boolean) => {
      setOpen(o);
      report(o);
    },
  };
}

function InlineSelect<T extends string | number>({
  ctx,
  options,
  allowClear,
  placeholder,
  showSearch,
}: {
  ctx: InlineEditorContext<T | null>;
  options: InlineOption<T>[];
  allowClear?: boolean;
  placeholder?: string;
  showSearch?: boolean;
}) {
  const popup = useInlineOpen(ctx);
  return (
    <Select<T | null>
      autoFocus
      {...popup}
      style={{ inlineSize: "100%" }}
      value={ctx.value}
      options={options}
      onChange={(v) => ctx.onChange(v ?? null)}
      disabled={ctx.disabled}
      status={ctx.status}
      aria-label={ctx.label}
      allowClear={allowClear}
      placeholder={placeholder}
      showSearch={showSearch ? { optionFilterProp: "label" } : undefined}
    />
  );
}

/** Several choices from a list (tags, categories). */
export function multiEditor<T extends string | number>(opts: {
  options: InlineOption<T>[];
  placeholder?: string;
}) {
  return function MultiEditor(ctx: InlineEditorContext<T[]>) {
    return (
      <Select<T[]>
        autoFocus
        mode="multiple"
        style={{ inlineSize: "100%" }}
        value={ctx.value}
        options={opts.options}
        onChange={(v) => ctx.onChange(v)}
        onOpenChange={ctx.onOpenChange}
        disabled={ctx.disabled}
        status={ctx.status}
        aria-label={ctx.label}
        placeholder={opts.placeholder}
        showSearch={{ optionFilterProp: "label" }}
      />
    );
  };
}

/** A Jalali date; null empties it. ⛔ Send `value.toISOString()` or the date part, never the text. */
export function dateEditor(opts: { allowClear?: boolean; disabledDate?: (d: Dayjs) => boolean } = {}) {
  return function DateEditor(ctx: InlineEditorContext<Dayjs | null>) {
    return (
      <DatePicker
        autoFocus
        style={{ inlineSize: "100%" }}
        value={ctx.value}
        onChange={(v) => ctx.onChange(v ?? null)}
        onOpenChange={ctx.onOpenChange}
        disabled={ctx.disabled}
        status={ctx.status}
        aria-label={ctx.label}
        allowClear={opts.allowClear ?? true}
        disabledDate={opts.disabledDate}
      />
    );
  };
}

