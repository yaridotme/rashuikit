// The comments block of any record (decision 014, 02-domain/09-comments.md): oldest first, a
// deleted one keeps its place («این یادداشت حذف شد»), an edited one says so. Presentational only —
// the app passes the data and the calls; the server decides who may edit or delete.
import { Avatar, Button, Empty, Mentions, Popconfirm, Space, Tag, Typography } from "antd";
import { useState } from "react";
import { formatDateTime } from "../format/dates";
import tokens from "../theme/tokens.json";

export type CommentPerson = { id: string; username: string; full_name: string };
export type CommentItem = {
  id: string;
  author: CommentPerson | null;
  author_label: string;
  text: string;
  written_at: string;
  edited_at: string | null;
  deleted_at: string | null;
  deleted_by: CommentPerson | null;
  can_edit: boolean;
  can_delete: boolean;
};

export type CommentsProps = {
  items: CommentItem[];
  /** Colleagues for the @ picker, by what was typed after @. */
  searchPeople: (q: string) => Promise<CommentPerson[]>;
  onWrite?: (text: string) => Promise<unknown>;
  onEdit: (id: string, text: string) => Promise<unknown>;
  onDelete: (id: string) => Promise<unknown>;
};

const who = (p: CommentPerson | null, label: string) => (p ? p.full_name || p.username : label);

/** «@sara» in the text, shown as a tag. */
function Body({ text }: { text: string }) {
  const parts = text.split(/(@[\w.-]+)/g);
  return (
    <Typography.Paragraph style={{ whiteSpace: "pre-wrap", marginBlock: tokens.space["1"] }}>
      {parts.map((p, i) =>
        p.startsWith("@") ? (
          <Tag key={i} color="processing" style={{ marginInline: tokens.space["1"] }}>
            {p}
          </Tag>
        ) : (
          p
        ),
      )}
    </Typography.Paragraph>
  );
}

function MentionInput({
  value,
  onChange,
  searchPeople,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  searchPeople: CommentsProps["searchPeople"];
  label: string;
}) {
  const [people, setPeople] = useState<CommentPerson[]>([]);
  const [loading, setLoading] = useState(false);
  return (
    <Mentions
      aria-label={label}
      autoSize={{ minRows: 2, maxRows: 8 }}
      placeholder="یادداشت… برای خبر دادن به همکار @ بزنید"
      value={value}
      onChange={onChange}
      loading={loading}
      onSearch={(q) => {
        setLoading(true);
        searchPeople(q)
          .then(setPeople)
          .finally(() => setLoading(false));
      }}
      options={people.map((p) => ({ value: p.username, label: `${p.full_name || p.username} (@${p.username})` }))}
    />
  );
}

function Row({ c, props }: { c: CommentItem; props: CommentsProps }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(c.text);
  const [busy, setBusy] = useState(false);
  const run = (p: Promise<unknown>, after?: () => void) => {
    setBusy(true);
    p.then(() => after?.()).catch(() => undefined).finally(() => setBusy(false));
  };
  const name = who(c.author, c.author_label);
  if (c.deleted_at) {
    return (
      <div style={{ display: "flex", gap: tokens.space["2"], alignItems: "center", paddingBlock: tokens.space["2"] }}>
        <Avatar size="small">{name.slice(0, 1)}</Avatar>
        <Typography.Text type="secondary" italic>
          این یادداشت حذف شد
          {c.deleted_by ? ` (${who(c.deleted_by, "")}، ${formatDateTime(c.deleted_at)})` : ""}
        </Typography.Text>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", gap: tokens.space["2"], paddingBlock: tokens.space["2"] }}>
      <Avatar size="small">{name.slice(0, 1)}</Avatar>
      <div style={{ flex: 1, minWidth: 0 }}>
        <Space size={tokens.space["2"]} wrap>
          <Typography.Text strong>{name}</Typography.Text>
          <Typography.Text type="secondary">{formatDateTime(c.written_at)}</Typography.Text>
          {c.edited_at && <Tag>ویرایش‌شده</Tag>}
          {!c.author && <Tag>سیستم</Tag>}
        </Space>
        {editing ? (
          <Space orientation="vertical" size={tokens.space["1"]} style={{ width: "100%", marginBlock: tokens.space["2"] }}>
            <MentionInput label="ویرایش یادداشت" value={text} onChange={setText} searchPeople={props.searchPeople} />
            <Space>
              <Button
                type="primary"
                size="small"
                loading={busy}
                disabled={!text.trim() || text.trim() === c.text}
                onClick={() => run(props.onEdit(c.id, text.trim()), () => setEditing(false))}
              >
                ذخیره
              </Button>
              <Button size="small" onClick={() => (setEditing(false), setText(c.text))}>
                انصراف
              </Button>
            </Space>
          </Space>
        ) : (
          <Body text={c.text} />
        )}
        {!editing && (c.can_edit || c.can_delete) && (
          <Space size={tokens.space["1"]}>
            {c.can_edit && (
              <Button type="link" size="small" onClick={() => setEditing(true)}>
                ویرایش
              </Button>
            )}
            {c.can_delete && (
              <Popconfirm
                title="این یادداشت حذف شود؟"
                description="جایش با «این یادداشت حذف شد» می‌ماند."
                okText="حذف"
                cancelText="انصراف"
                onConfirm={() => run(props.onDelete(c.id))}
              >
                <Button type="link" size="small" danger loading={busy}>
                  حذف
                </Button>
              </Popconfirm>
            )}
          </Space>
        )}
      </div>
    </div>
  );
}

export function Comments(props: CommentsProps) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <Space orientation="vertical" size={tokens.space["2"]} style={{ width: "100%" }}>
      {props.items.length === 0 && <Empty description="یادداشتی نیست." />}
      {props.items.map((c) => (
        <Row key={`${c.id}-${c.edited_at}-${c.deleted_at}`} c={c} props={props} />
      ))}
      {props.onWrite && (
        <Space orientation="vertical" size={tokens.space["1"]} style={{ width: "100%" }}>
          <MentionInput label="یادداشت تازه" value={text} onChange={setText} searchPeople={props.searchPeople} />
          <Button
            type="primary"
            disabled={!text.trim()}
            loading={busy}
            onClick={() => {
              if (!props.onWrite) return;
              setBusy(true);
              props.onWrite(text.trim())
                .then(() => setText(""))
                .catch(() => undefined)
                .finally(() => setBusy(false));
            }}
          >
            ثبت یادداشت
          </Button>
        </Space>
      )}
    </Space>
  );
}
