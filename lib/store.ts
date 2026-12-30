import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { existsSync } from "node:fs";
import { products as seed } from "@/lib/data";
import type { Product } from "@/lib/types";

export const statuses = { new: "Новый", confirmed: "Подтверждён", delivered: "Доставлен", cancelled: "Отменён" };
export type Status = keyof typeof statuses;
export type Order = {
  id: number; name: string; phone: string; city: string; comment: string;
  items: string[]; total: number; status: Status;
};
type Store = { products: Product[]; orders: Order[] };
const file = path.join(process.cwd(), "data", "store.json");

export async function readStore(): Promise<Store> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as Store;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    const saved = await readFile("data/products.json", "utf8").catch(() => null);
    return { products: saved ? (JSON.parse(saved) as Product[]) : seed, orders: [] };
  }
}
export async function writeStore(store: Store) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(store, null, 2));
  // Только товары, без заказов: этот файл отправляется на GitHub.
  await writeFile("data/products.json", JSON.stringify(store.products, null, 2));
}
export const getProducts = async () =>
  (await readStore()).products
    .filter((p) => p.is_active)
    .map((p) =>
      p.image_url && !existsSync(path.join(process.cwd(), "public", p.image_url))
        ? { ...p, image_url: null }
        : p,
    );