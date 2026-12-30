"use server";
import { mkdir, writeFile } from "node:fs/promises";
import { revalidatePath } from "next/cache";
import { readContent, writeContent, type Kind, type Settings } from "@/lib/content";

const local = () => {
  if (process.env.NODE_ENV === "production") throw new Error("Админка отключена");
};
const get = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

export async function saveSettings(form: FormData) {
  local();
  const content = await readContent();
  for (const key of Object.keys(content.settings) as (keyof Settings)[]) content.settings[key] = get(form, key);
  if (!content.settings.instagram.startsWith("https://")) throw new Error("Ссылка должна начинаться с https://");
  await writeContent(content);
  revalidatePath("/", "layout");
}

export async function saveItem(form: FormData) {
  local();
  const kind = get(form, "kind") as Kind;
  if (!["slides", "news", "reviews"].includes(kind)) throw new Error("Неизвестный раздел");
  const content = await readContent();
  const list = content[kind];
  const id = Number(get(form, "id")) || Date.now();
  const old = list.find((x) => x.id === id);

  if (form.has("remove")) {
    content[kind] = list.filter((x) => x.id !== id);
  } else {
    let image = old?.image ?? null;
    const photo = form.get("photo");
    if (photo instanceof File && photo.size) {
      const types: Record<string, string> = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" };
      const ext = types[photo.type];
      if (!ext || photo.size > 3_000_000) throw new Error("Нужно фото JPG, PNG или WebP до 3 МБ");
      const name = `${kind}-${Date.now()}.${ext}`;
      await mkdir("public/images", { recursive: true });
      await writeFile(`public/images/${name}`, Buffer.from(await photo.arrayBuffer()));
      image = `/images/${name}`;
    }
    const item = {
      id, image, title: get(form, "title"), title_tg: get(form, "title_tg"), text: get(form, "text"),
      text_tg: get(form, "text_tg"), slug: get(form, "slug"), visible: form.has("visible"),
    };
    content[kind] = old ? list.map((x) => (x.id === id ? item : x)) : [...list, item];
  }
  await writeContent(content);
  revalidatePath("/", "layout");
}