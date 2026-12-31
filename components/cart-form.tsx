"use client";
import Link from "next/link";
import { useState } from "react";
import { useUser } from "@/components/auth-buttons";
import { useCart } from "@/components/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addOrder } from "@/lib/demo-orders";

const related: Record<string, string> = {
  "steering-cover": "towels", vacuum: "glass-cleaner", "foam-3l": "towels",
  "glass-cleaner": "towels", "seat-heater": "steering-cover", bluetooth: "holder", holder: "cable",
};
const labels = { name: "Имя", phone: "Телефон", address: "Адрес или ориентир", comment: "Комментарий" };
const card = "rounded-2xl border bg-card p-4";
const main = "block rounded-full bg-primary p-3 text-center font-bold text-primary-foreground";

export function CartForm({ phone }: { phone: string }) {
  const { items, change, products } = useCart();
  const user = useUser();
  const [data, setData] = useState({ name: "", phone: "", address: "", comment: "" });
  const [done, setDone] = useState(0);
  const lines = products.filter((p) => p.in_stock && items[p.id]);
  const total = lines.reduce((s, p) => s + p.price * items[p.id], 0);
  const extra = products.filter((p) => p.in_stock && !items[p.id] && lines.some((l) => related[l.slug] === p.slug));
  const form = { ...data, name: data.name || (user?.active ? user.name : ""), phone: data.phone || (user?.active ? user.phone : "") };
  const goods = lines.map((p) => `${p.name_ru} × ${items[p.id]}`);
  const message = ["Здравствуйте! Хочу заказать:", ...goods, `Итого: ${total} сомони`,
    `Имя: ${form.name}`, `Телефон: ${form.phone}`, `Адрес: ${form.address}`, form.comment].filter(Boolean).join("\n");

  function order(e: React.FormEvent) {
    e.preventDefault();
    const id = addOrder({ phone: form.phone.replace(/[\s()-]/g, ""), total,
      items: [...goods, `Получатель: ${form.name}, ${form.address}. ${form.comment}`] });
    lines.forEach((p) => change(p.id, -items[p.id]));
    setDone(id);
  }

  if (done) {
    return (
      <main className="mx-auto max-w-md space-y-3 p-4 pt-12 pb-24 text-center">
        <p className="text-6xl text-primary">✓</p>
        <h1 className="text-3xl font-black">Демо-заказ №{done} сохранён</h1>
        <p className="text-muted-foreground">Продавцу он не отправлен. Чтобы заказать по-настоящему, позвоните: {phone}</p>
        <Link href="/track" className={main}>Отследить заказ</Link>
        {!user?.active && <Link href="/register" className="block rounded-full border p-3">Создать профиль (по желанию)</Link>}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-4 pb-24">
      <h1 className="mb-4 text-3xl font-black">Корзина</h1>
      {!lines.length ? (
        <div className={`${card} space-y-3 text-center`}>
          <p>Корзина пуста.</p>
          <Link href="/#catalog" className={main}>Выбрать товар</Link>
          <Link href="/track" className="block underline">Отследить заказ</Link>
        </div>
      ) : (
        <div className="grid items-start gap-4 md:grid-cols-2">
          <div className="space-y-3">
            {lines.map((p) => (
              <div key={p.id} className={`${card} flex items-center justify-between gap-3`}>
                <span>{p.name_ru}<br /><b className="text-primary">{p.price * items[p.id]} сомони</b></span>
                <span className="flex items-center gap-3">
                  <Button variant="outline" aria-label="Меньше" onClick={() => change(p.id, -1)}>−</Button>
                  {items[p.id]}
                  <Button variant="outline" aria-label="Больше" onClick={() => change(p.id, 1)}>+</Button>
                </span>
              </div>
            ))}
            {extra.length > 0 && <h2 className="pt-2 font-bold">Добавьте к заказу</h2>}
            {extra.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-primary p-3">
                <span>{p.name_ru}<br /><b className="text-primary">{p.price} сомони</b></span>
                <Button onClick={() => change(p.id, 1)}>+ Добавить</Button>
              </div>
            ))}
          </div>
          <form onSubmit={order} className={`${card} space-y-3`}>
            <p className="text-2xl font-black">Итого: {total} сомони</p>
            <p className="text-sm text-muted-foreground">Регистрация не нужна.</p>
            {(["name", "phone", "address", "comment"] as const).map((k) => (
              <Input key={k} type={k === "phone" ? "tel" : "text"} placeholder={labels[k]} aria-label={labels[k]} value={form[k]}
                required={k !== "comment"} onChange={(e) => setData({ ...data, [k]: e.target.value })} />
            ))}
            <a href={`https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener" className={main}>Заказать в WhatsApp</a>
            <Button type="submit" variant="outline" className="w-full">Оформить на сайте (демо)</Button>
            <a href={`tel:${phone}`} className="block text-center text-primary">Позвонить: {phone}</a>
          </form>
        </div>
      )}
    </main>
  );
}
