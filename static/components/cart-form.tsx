"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart";
import { Button } from "@/components/ui/button";
import { dict, nameOf } from "@/lib/i18n";
import { text } from "@/lib/text";

export function CartForm({ phone }: { phone: string }) {
  const { lang, items, change, products } = useCart();
  const t = text[lang];
  const cur = dict[lang].cur;
  const [note, setNote] = useState("");
  const lines = products.filter((p) => p.in_stock && items[p.id]);
  const total = lines.reduce((sum, p) => sum + p.price * items[p.id], 0);
  const order = [...lines.map((p) => `${nameOf(lang, p)} × ${items[p.id]}`), `${t.total}: ${total} ${cur}`].join("\n");
  const copy = () => navigator.clipboard.writeText(order).then(() => setNote("✓"), () => setNote(order));

  return (
    <main className="mx-auto max-w-lg space-y-4 p-4 pb-24">
      <Link href="/">{t.back}</Link>
      <h1 className="text-3xl font-black">{t.cart}</h1>
      {!lines.length && <p>{t.emptyCart}</p>}
      {lines.map((p) => (
        <div key={p.id} className="flex items-center justify-between gap-3">
          <span>{nameOf(lang, p)}<br /><b className="text-primary">{p.price * items[p.id]} {cur}</b></span>
          <span className="flex items-center gap-3">
            <Button variant="outline" aria-label={t.less} onClick={() => change(p.id, -1)}>−</Button>
            {items[p.id]}
            <Button variant="outline" aria-label={t.more} onClick={() => change(p.id, 1)}>+</Button>
          </span>
        </div>
      ))}
      {lines.length > 0 && (
        <div className="space-y-3">
          <p className="text-2xl font-black">{t.total}: {total} {cur}</p>
          <a href={`sms:${phone}?body=${encodeURIComponent(order)}`} className="block rounded-full bg-primary p-3 text-center font-bold text-primary-foreground">
            {lang === "tg" ? "Фармоиш бо SMS" : "Заказать по SMS"}
          </a>
          <Button variant="outline" className="w-full" onClick={copy}>{lang === "tg" ? "Нусхаи фармоиш" : "Скопировать заказ"}</Button>
          <p role="status" className="whitespace-pre-line">{note}</p>
          <a href={`tel:${phone}`} className="block text-center font-bold text-primary">{t.call}: {phone}</a>
        </div>
      )}
    </main>
  );
}