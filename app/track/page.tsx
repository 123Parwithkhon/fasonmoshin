"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { readOrders, statuses, type DemoOrder } from "@/lib/demo-orders";

export default function Track() {
  const [phone, setPhone] = useState("");
  const [found, setFound] = useState<DemoOrder[] | null>(null);
  return (
    <main className="mx-auto max-w-md space-y-3 p-4 pt-10 pb-24">
      <h1 className="text-3xl font-black">Отследить заказ</h1>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setFound(readOrders().filter((o) => o.phone === phone.replace(/[\s()-]/g, ""))); }}>
        <Input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+992..." aria-label="Телефон" />
        <Button type="submit">Найти</Button>
      </form>
      {found && !found.length && <p>Заказы с этим номером не найдены.</p>}
      {found?.map((o) => (
        <article key={o.id} className="rounded-2xl bg-card p-4">
          <b>Заказ №{o.id} · {o.date}</b>
          <p className="text-2xl font-black text-primary">{statuses[o.status]}</p>
          <p>{o.total} сомони</p>
        </article>
      ))}
      <p className="text-sm text-muted-foreground">Демо: видны только заказы из этого браузера.</p>
    </main>
  );
}