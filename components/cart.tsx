"use client";
import Link from "next/link";
import { createContext, useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useEdits } from "@/lib/edits";
import type { Lang } from "@/lib/i18n";
import { text } from "@/lib/text";
import type { Product } from "@/lib/types";

type Items = Record<string, number>;
type Cart = { lang: Lang; products: Product[]; items: Items; change: (id: number, delta: number) => void };
const Ctx = createContext<Cart>({ lang: "ru", products: [], items: {}, change: () => {} });
export const useCart = () => useContext(Ctx);

export function CartProvider({ lang, products: source, children }: { lang: Lang; products: Product[]; children: React.ReactNode }) {
  const [items, setItems] = useState<Items>({});
  const [ready, setReady] = useState(false);
  const edits = useEdits("products");
  const products = source.map((p) => {
    const e = edits[p.id];
    return e ? { ...p, in_stock: e.in_stock ?? p.in_stock, name_ru: e.title ?? p.name_ru, price: e.price ?? p.price, image_url: e.image ?? p.image_url } : p;
  });
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem("cart") ?? "{}") as Items); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("cart", JSON.stringify(items));
  }, [items, ready]);

  const change = (id: number, delta: number) =>
    setItems((old) => {
      const key = String(id);
      const next: Items = { ...old };
      const qty = Math.min(99, (next[key] ?? 0) + delta);
      if (qty <= 0) delete next[key];
      else next[key] = qty;
      return next;
    });

  return <Ctx.Provider value={{ lang, products, items, change }}>{children}</Ctx.Provider>;
}

export function AddButton({ id }: { id: number }) {
  const { lang, items, change } = useCart();
  return (
    <Button className="m-3 mt-auto" onClick={() => change(id, 1)}>
      {text[lang].add}{items[id] ? ` (${items[id]})` : ""}
    </Button>
  );
}

export function CartLink() {
  const { lang, items } = useCart();
  const count = Object.values(items).reduce((a, b) => a + b, 0);
  return (
    <Link href="/cart" className="fixed right-4 bottom-4 z-20 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground">
      {text[lang].cart} {count || ""}
    </Link>
  );
}
