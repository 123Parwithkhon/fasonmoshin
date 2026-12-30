"use client";
import { useState } from "react";
import { saveEdit, shrink, useEdits, type Edit } from "@/lib/edits";

export type Row = { id: string; title: string; text?: string; price?: number; image?: string };
const field = "w-full rounded-md border bg-muted p-2";

export function Editor({ section, rows }: { section: string; rows: Row[] }) {
  const edits = useEdits(section);
  const [note, setNote] = useState("");

  async function save(event: React.FormEvent<HTMLFormElement>, row: Row) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const edit: Edit = { title: String(form.get("title")) };
    if (row.text !== undefined) edit.text = String(form.get("text"));
    if (row.price !== undefined) edit.price = Number(form.get("price"));
    try {
      const photo = form.get("photo");
      if (photo instanceof File && photo.size) edit.image = await shrink(photo);
      saveEdit(section, row.id, edit);
      setNote("Сохранено. Откройте сайт в этом браузере.");
    } catch {
      setNote("Не удалось сохранить: возможно, слишком много фото.");
    }
  }

  return (
    <div className="space-y-2">
      <p role="status" className="font-bold text-primary">{note}</p>
      {rows.map((row) => {
        const now = { ...row, ...edits[row.id] };
        return (
          <details key={row.id} className="rounded-xl bg-card p-3">
            <summary className="flex cursor-pointer items-center gap-3">
              {now.image
                ? <img src={now.image} alt="" className="size-14 shrink-0 rounded-md object-cover" />
                : <span className="grid size-14 shrink-0 place-items-center rounded-md bg-muted text-xs">нет фото</span>}
              <span className="min-w-0 flex-1 break-words">{now.title}</span>
              <b className="text-primary">Изменить</b>
            </summary>
            <form key={JSON.stringify(now)} onSubmit={(e) => save(e, row)} className="space-y-2 pt-3">
              <input className={field} name="title" aria-label="Название" defaultValue={now.title} required />
              {row.text !== undefined && <textarea className={field} name="text" aria-label="Текст" defaultValue={now.text} />}
              {row.price !== undefined && <input className={field} name="price" type="number" min="1" aria-label="Цена" defaultValue={now.price} required />}
              <input className={field} name="photo" type="file" accept="image/*" aria-label="Фото" />
              <div className="grid grid-cols-2 gap-2">
                <button className="rounded-md bg-primary p-2 font-bold text-primary-foreground">Сохранить</button>
                <button type="button" className="rounded-md border p-2" onClick={() => saveEdit(section, row.id, null)}>Вернуть как было</button>
              </div>
            </form>
          </details>
        );
      })}
    </div>
  );
}