import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { readContent, writeContent, type ProductSet } from "@/lib/content";
import { getProducts } from "@/lib/store";
import { savePhoto } from "@/lib/upload";

export const dynamic = "force-dynamic";
const field = "w-full rounded-md border bg-muted p-2";

async function save(form: FormData) {
  "use server";
  if (process.env.NODE_ENV === "production") throw new Error("Админка отключена");
  const content = await readContent();
  const id = Number(form.get("id")) || Date.now();
  const set = {
    id, title: String(form.get("title")).trim(), title_tg: String(form.get("title_tg")).trim(),
    slugs: form.getAll("slugs").map(String),
    image: (await savePhoto(form.get("photo"), "set")) ?? content.sets.find((s) => s.id === id)?.image ?? null,
  };
  const exists = content.sets.some((s) => s.id === id);
  if (form.has("remove")) content.sets = content.sets.filter((s) => s.id !== id);
  else content.sets = exists ? content.sets.map((s) => (s.id === id ? set : s)) : [...content.sets, set];
  await writeContent(content);
  revalidatePath("/", "layout");
}

export default async function Sets() {
  if (process.env.NODE_ENV === "production") notFound();
  const { sets } = await readContent();
  const products = await getProducts();

  const form = (s?: ProductSet) => (
    <form action={save} className="space-y-2 pt-3">
      <input type="hidden" name="id" value={s?.id ?? ""} />
      <input className={field} name="title" placeholder="Название (RU)" defaultValue={s?.title} required />
      <input className={field} name="title_tg" placeholder="Название (TG)" defaultValue={s?.title_tg} />
      <label className="block">Фото подборки<input className={field} type="file" name="photo" accept="image/jpeg,image/png,image/webp" /></label>
      {products.map((p) => (
        <label key={p.id} className="block">
          <input type="checkbox" name="slugs" value={p.slug} defaultChecked={s?.slugs.includes(p.slug)} /> {p.name_ru}
        </label>
      ))}
      {s && <label className="block"><input type="checkbox" name="remove" /> Удалить подборку</label>}
      <button className="rounded-md bg-primary px-4 py-2 font-bold text-primary-foreground">Сохранить</button>
    </form>
  );

  return (
    <main className="mx-auto max-w-3xl space-y-3 p-4 pb-24">
      <h1 className="text-3xl font-black">Подборки</h1>
      <details className="rounded-xl border border-primary p-4"><summary>+ Добавить</summary>{form()}</details>
      {sets.map((s) => (
        <details key={s.id} className="rounded-xl bg-card p-4"><summary>{s.title}</summary>{form(s)}</details>
      ))}
    </main>
  );
}