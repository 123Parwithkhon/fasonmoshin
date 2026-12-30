"use server";
import { getLang } from "@/lib/lang";
import { readStore, writeStore } from "@/lib/store";
import { text } from "@/lib/text";

export type OrderState = {
  message: string;
  values: { name: string; phone: string; city: string; comment: string };
};

export async function checkOrder(_: OrderState, form: FormData): Promise<OrderState> {
  const t = text[await getLang()];
  const get = (key: string) => String(form.get(key) ?? "").trim();
  const values = { name: get("name"), phone: get("phone"), city: get("city"), comment: get("comment") };
  const reply = (message: string) => ({ message, values });

  if (get("website")) return reply(t.eCart);
  if (values.name.length < 2 || values.name.length > 60) return reply(t.eName);
  if (!/^\+?[\d\s()-]{9,20}$/.test(values.phone)) return reply(t.ePhone);
  if (values.city.length < 2 || values.city.length > 60) return reply(t.eCity);
  if (values.comment.length > 500) return reply(t.eComment);

  let cart: unknown;
  try { cart = JSON.parse(get("cart")); } catch { return reply(t.eCart); }
  if (typeof cart !== "object" || cart === null) return reply(t.eCart);

  const store = await readStore();
  const items: string[] = [];
  let total = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const p = store.products.find((x) => x.id === Number(id) && x.is_active && x.in_stock);
    if (!p || typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > 99) return reply(t.eCart);
    total += p.price * qty;
    items.push(`${p.name_ru} × ${qty}`);
  }
  if (!total) return reply(t.emptyCart);
  if (process.env.NODE_ENV === "production") return reply(`${t.ok}: ${total}`);

  const id = store.orders.length + 1;
  store.orders.push({ id, ...values, items, total, status: "new" });
  await writeStore(store);
  return reply(`✓ №${id}: ${total}`);
}