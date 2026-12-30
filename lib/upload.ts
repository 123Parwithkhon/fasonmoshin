import { mkdir, writeFile } from "node:fs/promises";

const types: Record<string, string> = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" };

export async function savePhoto(photo: FormDataEntryValue | null, prefix: string) {
  if (!(photo instanceof File) || !photo.size) return null;
  const ext = types[photo.type];
  if (!ext || photo.size > 3_000_000) throw new Error("Нужно фото JPG, PNG или WebP до 3 МБ");
  const name = `${prefix}-${Date.now()}.${ext}`;
  await mkdir("public/images", { recursive: true });
  await writeFile(`public/images/${name}`, Buffer.from(await photo.arrayBuffer()));
  return `/images/${name}`;
}