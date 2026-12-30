"use client";
import Link from "next/link";
import { useState } from "react";
import { useUser } from "@/components/auth-buttons";
import { useCart } from "@/components/cart";
import { Button } from "@/components/ui/button";
import { addOrder } from "@/lib/demo-orders";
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
  const user = useUser();
  const tg = lang === "tg";
  const checkout = () => {
    if (!user?.active) return;
    const id = addOrder({ phone: user.phone, total, items: lines.map((p) => `${nameOf(lang, p)} × ${items[p.id]}`) });
    lines.forEach((p) => change(p.id, -items[p.id]));
    setNote(tg ? `Фармоиши намоишӣ №${id} захира шуд. Ба фурӯшанда фиристода намешавад.` : `Демо-заказ №${id} сохранён. Продавцу он не отправляется.`);
  };
  const copy = () => navigator.clipboard.writeText(order).then(() => setNote("✓"), () => setNote(order));

  return (
    <main className="mx-auto max-w-lg space-y-4 p-4 pb-24">
      <Link href="/">{t.back}</Link>
      <h1 className="text-3xl font-black">{t.cart}</h1>
      {!lines.length && !note && <p>{t.emptyCart}</p>}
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
          {user?.active ? (
            <Button className="w-full" onClick={checkout}>{tg ? "Фармоиш додан (намоишӣ)" : "Оформить заказ (демо)"}</Button>
          ) : (
            <Link href="/login" className="block rounded-full border p-3 text-center font-bold">
              {tg ? "Барои фармоиш дар сайт дароед" : "Войдите, чтобы оформить на сайте"}
            </Link>
          )}
          <a href={`sms:${phone}?body=${encodeURIComponent(order)}`} className="block rounded-full bg-primary p-3 text-center font-bold text-primary-foreground">
            {lang === "tg" ? "Фармоиш бо SMS" : "Заказать по SMS"}
          </a>
          <Button variant="outline" className="w-full" onClick={copy}>{lang === "tg" ? "Нусхаи фармоиш" : "Скопировать заказ"}</Button>
          <a href={`tel:${phone}`} className="block text-center font-bold text-primary">{t.call}: {phone}</a>
        </div>
      )}
      <p role="status" className="whitespace-pre-line font-bold">{note}</p>
      {!lines.length && note && <Link href="/login" className="block underline">{tg ? "Фармоишҳои ман" : "Мои заказы"}</Link>}
    </main>
  );
}