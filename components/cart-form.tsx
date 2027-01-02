"use client"; import { OrderById, Thumb } from "@/components/order-items";
import Link from "next/link";
import { useState } from "react";
import { useUser } from "@/components/auth-buttons";
import { useCart } from "@/components/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addOrder } from "@/lib/demo-orders";
import { nameOf } from "@/lib/i18n";

const related: Record<string, string> = {
  "steering-cover": "towels", vacuum: "glass-cleaner", "foam-3l": "towels",
  "glass-cleaner": "towels", "seat-heater": "steering-cover", bluetooth: "holder", holder: "cable",
};
const words = {
  ru: { name: "Имя", phone: "Телефон", address: "Адрес или ориентир", comment: "Комментарий", cart: "Корзина", empty: "Корзина пуста.",
    choose: "Выбрать товар", track: "Отследить заказ", more: "Добавьте к заказу", add: "+ Добавить", total: "Итого", cur: "сомони",
    free: "Регистрация не нужна.", wa: "Заказать в WhatsApp", demo: "Оформить на сайте (демо)", call: "Позвонить",
    hello: "Здравствуйте! Хочу заказать:", to: "Получатель", saved: "Демо-заказ сохранён, №", not: "Продавцу он не отправлен. Чтобы заказать по-настоящему, позвоните:",
    profile: "Создать профиль (по желанию)" },
  tg: { name: "Ном", phone: "Телефон", address: "Суроға ё нишона", comment: "Шарҳ", cart: "Сабад", empty: "Сабад холӣ аст.",
    choose: "Интихоби мол", track: "Пайгирии фармоиш", more: "Ба фармоиш илова кунед", add: "+ Илова", total: "Ҳамагӣ", cur: "сомонӣ",
    free: "Бақайдгирӣ лозим нест.", wa: "Фармоиш тавассути WhatsApp", demo: "Фармоиш дар сайт (намоишӣ)", call: "Занг задан",
    hello: "Салом! Мехоҳам фармоиш диҳам:", to: "Гиранда", saved: "Фармоиши намоишӣ захира шуд, №", not: "Он ба фурӯшанда фиристода нашуд. Барои фармоиши воқеӣ занг занед:",
    profile: "Сохтани профил (ихтиёрӣ)" },
};
const card = "rounded-2xl border bg-card p-4";
const main = "block rounded-full bg-primary p-3 text-center font-bold text-primary-foreground";

export function CartForm({ phone }: { phone: string }) {
  const { lang, items, change, products } = useCart();
  const t = words[lang];
  const user = useUser();
  const [data, setData] = useState({ name: "", phone: "", address: "", comment: "" });
  const [done, setDone] = useState(0);
  const lines = products.filter((p) => p.in_stock && items[p.id]);
  const total = lines.reduce((s, p) => s + p.price * items[p.id], 0);
  const extra = products.filter((p) => p.in_stock && !items[p.id] && lines.some((l) => related[l.slug] === p.slug));
  const form = { ...data, name: data.name || (user?.active ? user.name : ""), phone: data.phone || (user?.active ? user.phone : "") };
  const goods = lines.map((p) => `${nameOf(lang, p)} × ${items[p.id]}`);
  const message = [t.hello, ...goods, `${t.total}: ${total} ${t.cur}`,
    `${t.name}: ${form.name}`, `${t.phone}: ${form.phone}`, `${t.address}: ${form.address}`, form.comment].filter(Boolean).join("\n");

  function order(e: React.FormEvent) {
    e.preventDefault();
    const id = addOrder({ phone: form.phone.replace(/[\s()-]/g, ""), total,
      items: [...goods, `${t.to}: ${form.name}, ${form.address}. ${form.comment}`] });
    lines.forEach((p) => change(p.id, -items[p.id]));
    setDone(id);
  }

  if (done) {
    return (
      <main className="mx-auto max-w-md space-y-3 p-4 pt-12 pb-24 text-center">
        <p className="text-6xl text-primary">✓</p>
        <h1 className="text-3xl font-black">{t.saved}{done}</h1>
        <OrderById id={done} /><p className="text-muted-foreground">{t.not} {phone}</p>
        <Link href="/track" className={main}>{t.track}</Link>
        {!user?.active && <Link href="/register" className="block rounded-full border p-3">{t.profile}</Link>}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-4 pb-24">
      <h1 className="mb-4 text-3xl font-black">{t.cart}</h1>
      {!lines.length ? (
        <div className={`${card} space-y-3 text-center`}>
          <p>{t.empty}</p>
          <Link href="/#catalog" className={main}>{t.choose}</Link>
          <Link href="/track" className="block underline">{t.track}</Link>
        </div>
      ) : (
        <div className="grid items-start gap-4 md:grid-cols-2">
          <div className="space-y-3">
            {lines.map((p) => (
              <div key={p.id} className={`${card} flex items-center justify-between gap-3`}>
                <Thumb src={p.image_url} /><span className="flex-1">{nameOf(lang, p)}<br /><b className="text-primary">{p.price * items[p.id]} {t.cur}</b></span>
                <span className="flex items-center gap-3">
                  <Button variant="outline" aria-label="−" onClick={() => change(p.id, -1)}>−</Button>
                  {items[p.id]}
                  <Button variant="outline" aria-label="+" onClick={() => change(p.id, 1)}>+</Button>
                </span>
              </div>
            ))}
            {extra.length > 0 && <h2 className="pt-2 font-bold">{t.more}</h2>}
            {extra.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-primary p-3">
                <Thumb src={p.image_url} /><span className="flex-1">{nameOf(lang, p)}<br /><b className="text-primary">{p.price} {t.cur}</b></span>
                <Button onClick={() => change(p.id, 1)}>{t.add}</Button>
              </div>
            ))}
          </div>
          <form onSubmit={order} className={`${card} space-y-3`}>
            <p className="text-2xl font-black">{t.total}: {total} {t.cur}</p>
            <p className="text-sm text-muted-foreground">{t.free}</p>
            {(["name", "phone", "address", "comment"] as const).map((k) => (
              <Input key={k} type={k === "phone" ? "tel" : "text"} placeholder={t[k]} aria-label={t[k]} value={form[k]}
                required={k !== "comment"} onChange={(e) => setData({ ...data, [k]: e.target.value })} />
            ))}
            <a href={`https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener" className={main}>{t.wa}</a>
            <Button type="submit" variant="outline" className="w-full">{t.demo}</Button>
            <a href={`tel:${phone}`} className="block text-center text-primary">{t.call}: {phone}</a>
          </form>
        </div>
      )}
    </main>
  );
}


