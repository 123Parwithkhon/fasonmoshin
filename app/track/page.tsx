"use client"; import { OrderItems } from "@/components/order-items";
import { useState } from "react";
import { useCart } from "@/components/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { readOrders, statuses, type DemoOrder } from "@/lib/demo-orders";

const words = {
  ru: { title: "Отследить заказ", find: "Найти", phone: "Телефон", none: "Заказы с этим номером не найдены.", order: "Заказ", cur: "сомони",
    demo: "Демо: видны только заказы из этого браузера.", status: statuses },
  tg: { title: "Пайгирии фармоиш", find: "Ёфтан", phone: "Телефон", none: "Бо ин рақам фармоиш ёфт нашуд.", order: "Фармоиш", cur: "сомонӣ",
    demo: "Намоишӣ: танҳо фармоишҳои ҳамин браузер намоён мешаванд.",
    status: { new: "Нав", confirmed: "Тасдиқ шуд", shipping: "Ба курер супурда шуд", delivered: "Расонида шуд", cancelled: "Бекор шуд" } },
};

export default function Track() {
  const t = words[useCart().lang];
  const [phone, setPhone] = useState("");
  const [found, setFound] = useState<DemoOrder[] | null>(null);
  return (
    <main className="mx-auto max-w-md space-y-3 p-4 pt-10 pb-24">
      <h1 className="text-3xl font-black">{t.title}</h1>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setFound(readOrders().filter((o) => o.phone === phone.replace(/[\s()-]/g, ""))); }}>
        <Input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+992..." aria-label={t.phone} />
        <Button type="submit">{t.find}</Button>
      </form>
      {found && !found.length && <p>{t.none}</p>}
      {found?.map((o) => (
        <article key={o.id} className="rounded-2xl bg-card p-4">
          <b>{t.order} №{o.id} · {o.date}</b>
          <p className="text-2xl font-black text-primary">{t.status[o.status]}</p>
          <OrderItems items={o.items} /><p>{o.total} {t.cur}</p>
        </article>
      ))}
      <p className="text-sm text-muted-foreground">{t.demo}</p>
    </main>
  );
}

