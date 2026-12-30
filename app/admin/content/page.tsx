import Link from "next/link";
import { notFound } from "next/navigation";
import { readContent, type Item, type Kind } from "@/lib/content";
import { getProducts } from "@/lib/store";
import { saveItem, saveSettings } from "./actions";

export const dynamic = "force-dynamic";
const field = "w-full rounded-md border bg-muted p-2";
const btn = "rounded-md bg-primary px-4 py-2 font-bold text-primary-foreground";
const sections: [Kind, string][] = [["slides", "Слайды"], ["news", "Новости"], ["reviews", "Отзывы"]];
const labels = {
  title: "Заголовок (RU)", title_tg: "Заголовок (TG)", delivery: "Доставка и гарантии (RU)",
  delivery_tg: "Доставка и гарантии (TG)", phone: "Телефон", instagram: "Instagram",
};

export default async function ContentAdmin() {
  if (process.env.NODE_ENV === "production") notFound();
  const content = await readContent();
  const products = await getProducts();

  const form = (kind: Kind, x?: Item) => (
    <form action={saveItem} className="space-y-2 pt-3">
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={x?.id ?? ""} />
      <input className={field} name="title" placeholder={kind === "reviews" ? "Имя автора" : "Заголовок"} defaultValue={x?.title} required />
      <input className={field} name="title_tg" placeholder="Заголовок (TG)" defaultValue={x?.title_tg} />
      <textarea className={field} name="text" placeholder="Текст" defaultValue={x?.text} />
      <textarea className={field} name="text_tg" placeholder="Текст (TG)" defaultValue={x?.text_tg} />
      {kind === "slides" && (
        <select className={field} name="slug" defaultValue={x?.slug ?? ""}>
          <option value="">Ссылка на каталог</option>
          {products.map((p) => <option key={p.id} value={p.slug}>{p.name_ru}</option>)}
        </select>
      )}
      <label className="block">Фото<input className={field} type="file" name="photo" accept="image/jpeg,image/png,image/webp" /></label>
      <label className="mr-4"><input type="checkbox" name="visible" defaultChecked={x?.visible ?? true} /> Показывать</label>
      {x && <label><input type="checkbox" name="remove" /> Удалить</label>}
      <button className={`${btn} block`}>Сохранить</button>
    </form>
  );

  return (
    <main className="mx-auto max-w-3xl space-y-4 p-4 pb-24">
      <Link href="/admin" className="text-primary">← Товары и заказы</Link>
      <h1 className="text-3xl font-black">Управление сайтом</h1>
      <details className="rounded-xl bg-card p-4">
        <summary>Тексты и контакты</summary>
        <form action={saveSettings} className="space-y-2 pt-3">
          {(Object.keys(labels) as (keyof typeof labels)[]).map((k) => (
            <label key={k} className="block">{labels[k]}
              <input className={field} name={k} defaultValue={content.settings[k]} required />
            </label>
          ))}
          {([["delivery_image", "Фото: доставка и гарантии"], ["contact_image", "Фото: контакты"]] as const).map(([k, label]) => (
            <div key={k}>
              <label className="block">{label}<input className={field} type="file" name={k} accept="image/jpeg,image/png,image/webp" /></label>
              {content.settings[k] && <label><input type="checkbox" name={`remove_${k}`} /> Убрать фото</label>}
            </div>
          ))}
          <button className={btn}>Сохранить</button>
        </form>
      </details>
      {sections.map(([kind, name]) => (
        <section key={kind} className="space-y-2">
          <h2 className="text-2xl font-bold">{name}</h2>
          <details className="rounded-xl border border-primary p-4"><summary>+ Добавить</summary>{form(kind)}</details>
          {content[kind].map((x) => (
            <details key={x.id} className="rounded-xl bg-card p-4">
              <summary>{x.title}{x.visible ? "" : " (скрыто)"}</summary>{form(kind, x)}
            </details>
          ))}
        </section>
      ))}
    </main>
  );
}