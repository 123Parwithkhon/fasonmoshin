import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { readContent, writeContent } from "@/lib/content";
import { readStore } from "@/lib/store";
import type { Category } from "@/lib/types";

export const dynamic = "force-dynamic";
const field = "w-full rounded-md border bg-muted p-2";

async function save(form: FormData) {
  "use server";
  if (process.env.NODE_ENV === "production") throw new Error("Админка отключена");
  const content = await readContent();
  const id = Number(form.get("id")) || Date.now();
  const old = content.categories.find((c) => c.id === id);
  if (form.has("remove")) {
    const used = (await readStore()).products.some((p) => p.category_id === id);
    if (used) throw new Error("Сначала переместите товары в другую категорию");
    content.categories = content.categories.filter((c) => c.id !== id);
  } else {
    const category = {
      id, slug: old?.slug ?? `c-${id}`, sort_order: Number(form.get("sort_order")),
      name_ru: String(form.get("name_ru")).trim(), name_tg: String(form.get("name_tg")).trim() || null,
    };
    content.categories = [...content.categories.filter((c) => c.id !== id), category]
      .sort((a, b) => a.sort_order - b.sort_order);
  }
  await writeContent(content);
  revalidatePath("/", "layout");
}

export default async function Categories() {
  if (process.env.NODE_ENV === "production") notFound();
  const { categories } = await readContent();

  const form = (c?: Category) => (
    <form action={save} className="space-y-2 pt-3">
      <input type="hidden" name="id" value={c?.id ?? ""} />
      <input className={field} name="name_ru" placeholder="Название (RU)" defaultValue={c?.name_ru} required />
      <input className={field} name="name_tg" placeholder="Название (TG)" defaultValue={c?.name_tg ?? ""} />
      <input className={field} name="sort_order" type="number" placeholder="Порядок" defaultValue={c?.sort_order ?? categories.length + 1} />
      {c && <label className="block"><input type="checkbox" name="remove" /> Удалить (только пустую)</label>}
      <button className="rounded-md bg-primary px-4 py-2 font-bold text-primary-foreground">Сохранить</button>
    </form>
  );

  return (
    <main className="mx-auto max-w-3xl space-y-3 p-4 pb-24">
      <h1 className="text-3xl font-black">Категории</h1>
      <details className="rounded-xl border border-primary p-4"><summary>+ Добавить</summary>{form()}</details>
      {categories.map((c) => (
        <details key={c.id} className="rounded-xl bg-card p-4"><summary>{c.name_ru}</summary>{form(c)}</details>
      ))}
    </main>
  );
}