"use server";
import { mkdir, writeFile } from "node:fs/promises";
import { revalidatePath } from "next/cache";
import { readStore, statuses, writeStore, type Status } from "@/lib/store";

const local = () => {
  if (process.env.NODE_ENV === "production") throw new Error("Админка отключена");
};

export async function saveProduct(form: FormData) {
  local();
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const store = await readStore();
  const id = Number(get("id")) || Math.max(0, ...store.products.map((p) => p.id)) + 1;
  const old = store.products.find((p) => p.id === id);
  const price = Number(get("price"));
  if (!get("name_ru") || !(price > 0)) throw new Error("Проверьте название и цену");

  let image_url = old?.image_url ?? null;
  const photo = form.get("photo");
  if (photo instanceof File && photo.size) {
    const ext = ({ "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" } as Record<string, string>)[photo.type];
    if (!ext || photo.size > 3_000_000) throw new Error("Нужно фото JPG, PNG или WebP до 3 МБ");
    const name = `${id}-${Date.now()}.${ext}`;
    await mkdir("public/images", { recursive: true });
    await writeFile(`public/images/${name}`, Buffer.from(await photo.arrayBuffer()));
    image_url = `/images/${name}`;
  }

  const product = {
    id, image_url, price, name_ru: get("name_ru"), name_tg: get("name_tg") || null,
    category_id: Number(get("category_id")), slug: old?.slug ?? `p-${id}`,
    description_ru: get("description_ru") || null, description_tg: old?.description_tg ?? null,
    in_stock: form.has("in_stock"), is_active: form.has("is_active"),
    created_at: old?.created_at ?? new Date().toISOString(),
  };
  store.products = old ? store.products.map((p) => (p.id === id ? product : p)) : [...store.products, product];
  await writeStore(store);
  revalidatePath("/", "layout");
}

export async function setStatus(form: FormData) {
  local();
  const store = await readStore();
  const order = store.orders.find((o) => o.id === Number(form.get("id")));
  const status = String(form.get("status"));
  if (order && status in statuses) order.status = status as Status;
  await writeStore(store);
  revalidatePath("/admin");
}