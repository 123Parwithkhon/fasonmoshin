import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readContent } from "@/lib/content";
import { readStore, statuses } from "@/lib/store";
import type { Category, Product } from "@/lib/types";
import { saveProduct, setStatus } from "./actions";

export const dynamic = "force-dynamic";

const field = "w-full rounded-md border bg-muted p-2";
const btn = "rounded-md bg-primary px-4 py-2 font-bold text-primary-foreground";
const chip = (on: boolean) => `rounded-full border px-4 py-1 ${on ? "bg-primary font-bold text-primary-foreground" : ""}`;

function ProductForm({ p, categories }: { p?: Product; categories: Category[] }) {
  return (
    <form key={JSON.stringify(p)} action={saveProduct} className="grid gap-3 pt-4 sm:grid-cols-2">
      <input type="hidden" name="id" value={p?.id ?? ""} />
      <label>Название (RU)<input className={field} name="name_ru" defaultValue={p?.name_ru} required /></label>
      <label>Название (TG)<input className={field} name="name_tg" defaultValue={p?.name_tg ?? ""} /></label>
      <label>Цена, сомони<input className={field} name="price" type="number" min="1" step="0.01" defaultValue={p?.price} required /></label>
      <label>Категория
        <select className={field} name="category_id" defaultValue={p?.category_id ?? categories[0]?.id}>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name_ru}</option>)}
        </select>
      </label>
      <label className="sm:col-span-2">Описание
        <textarea className={field} name="description_ru" rows={3} defaultValue={p?.description_ru ?? ""} />
      </label>
      <label className="sm:col-span-2">Фото (JPG, PNG, WebP до 3 МБ)
        <input className={field} name="photo" type="file" accept="image/jpeg,image/png,image/webp" />
      </label>
      <label><input type="checkbox" name="in_stock" defaultChecked={p?.in_stock ?? true} /> В наличии</label>
      <label><input type="checkbox" name="is_active" defaultChecked={p?.is_active ?? true} /> Показывать на сайте</label>
      <button className={`${btn} sm:col-span-2`}>Сохранить</button>
    </form>
  );
}

type Props = { searchParams: Promise<{ tab?: string; status?: string; q?: string }> };

export default async function Admin({ searchParams }: Props) {
  if (process.env.NODE_ENV === "production") notFound();
  const { tab = "orders", status = "", q = "" } = await searchParams;
  const { products, orders } = await readStore();
  const { categories } = await readContent();

  const stats = [
    ["Товаров", products.length],
    ["Новых заказов", orders.filter((o) => o.status === "new").length],
    ["Доставлено, сомони", orders.filter((o) => o.status === "delivered").reduce((s, o) => s + o.total, 0)],
  ];
  const shownOrders = orders.filter((o) => !status || o.status === status).reverse();
  const shownProducts = products.filter((p) => p.name_ru.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <main className="mx-auto max-w-3xl space-y-5 p-4 pb-24">
      <h1 className="text-3xl font-black">Админ-панель</h1>

      <div className="grid grid-cols-3 gap-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl border-t-4 border-t-primary bg-card p-3">
            <b className="text-2xl text-primary sm:text-3xl">{value}</b>
            <p className="text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <nav className="grid grid-cols-2 gap-2 text-center">
        <Link href="/admin" className={chip(tab !== "products")}>Заказы</Link>
        <Link href="/admin?tab=products" className={chip(tab === "products")}>Товары</Link>
      </nav>

      {tab === "products" ? (
        <>
          <details className="rounded-xl border border-primary p-4">
            <summary className="font-bold">+ Добавить товар</summary>
            <ProductForm categories={categories} />
          </details>
          <form action="/admin" className="flex gap-2">
            <input type="hidden" name="tab" value="products" />
            <input className={field} name="q" type="search" defaultValue={q} placeholder="Поиск товара" />
            <button className={btn}>Найти</button>
          </form>
          {!shownProducts.length && <p className="text-muted-foreground">Ничего не найдено.</p>}
          {shownProducts.map((p) => (
            <details key={p.id} className="rounded-xl bg-card p-3">
              <summary className="flex cursor-pointer items-center gap-3">
                {p.image_url
                  ? <Image src={p.image_url} alt="" width={56} height={56} className="size-14 rounded-md object-cover" />
                  : <span className="grid size-14 place-items-center rounded-md bg-muted text-xs">нет фото</span>}
                <span className="flex-1">
                  {p.name_ru}
                  <span className="block text-sm text-muted-foreground">
                    {!p.is_active ? "Скрыт" : p.in_stock ? "В наличии" : "Нет в наличии"}
                  </span>
                </span>
                <b className="text-primary">{p.price} с.</b>
              </summary>
              <ProductForm p={p} categories={categories} />
            </details>
          ))}
        </>
      ) : (
        <>
          <nav className="flex flex-wrap gap-2 text-sm">
            <Link href="/admin" className={chip(!status)}>Все</Link>
            {Object.entries(statuses).map(([key, label]) => (
              <Link key={key} href={`/admin?status=${key}`} className={chip(status === key)}>{label}</Link>
            ))}
          </nav>
          {!shownOrders.length && <p className="text-muted-foreground">Заказов нет.</p>}
          {shownOrders.map((o) => (
            <article key={o.id} className="space-y-2 rounded-xl bg-card p-4">
              <div className="flex justify-between gap-3">
                <b>№{o.id} · {o.name}</b>
                <b className="text-xl text-primary">{o.total} с.</b>
              </div>
              <a href={`tel:${o.phone}`} className="block underline">{o.phone}</a>
              <p className="text-muted-foreground">{o.city}{o.comment && ` · ${o.comment}`}</p>
              <ul className="list-inside list-disc">{o.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <form action={setStatus} className="flex gap-2">
                <input type="hidden" name="id" value={o.id} />
                <select key={o.status} name="status" defaultValue={o.status} className={field} aria-label="Статус">
                  {Object.entries(statuses).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                </select>
                <button className={btn}>Изменить</button>
              </form>
            </article>
          ))}
        </>
      )}
    </main>
  );
}