"use server";
import { revalidatePath } from "next/cache";
import { readContent, writeContent, type Kind, type Settings } from "@/lib/content";
import { savePhoto } from "@/lib/upload";

const local = () => {
  if (process.env.NODE_ENV === "production") throw new Error("Админка отключена");
};
const get = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

export async function saveSettings(form: FormData) {
  local();
  const content = await readContent();
  const images = ["delivery_image", "contact_image"] as const;
  for (const key of Object.keys(content.settings) as (keyof Settings)[]) {
    if (!images.some((i) => i === key)) content.settings[key] = get(form, key);
  }
  for (const key of images) {
    const uploaded = await savePhoto(form.get(key), key);
    content.settings[key] = form.has(`remove_${key}`) ? "" : (uploaded ?? content.settings[key]);
  }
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
    const image = (await savePhoto(form.get("photo"), kind)) ?? old?.image ?? null;
    const item = {
      id, image, title: get(form, "title"), title_tg: get(form, "title_tg"), text: get(form, "text"),
      text_tg: get(form, "text_tg"), slug: get(form, "slug"), visible: form.has("visible"),
    };
    content[kind] = old ? list.map((x) => (x.id === id ? item : x)) : [...list, item];
  }
  await writeContent(content);
  revalidatePath("/", "layout");
}