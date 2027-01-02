"use client"; import { OrderItems } from "@/components/order-items";
import Link from "next/link";
import { useEffect, useState } from "react";
import { saveUser, useUser } from "@/components/auth-buttons";
import { useCart } from "@/components/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ADMIN_PHONE, readOrders, readUsers, statuses, type DemoOrder } from "@/lib/demo-orders";

const words = {
  ru: { name: "Имя", city: "Город", car: "Моя машина (марка, модель, год)", save: "Сохранить", saved: "Сохранено", out: "Выйти",
    login: "Войдите, чтобы открыть профиль", admin: "Открыть админ-панель", orders: "Мои заказы", none: "Заказов пока нет.", cur: "сомони",
    demo: "Демо-режим: данные сохраняются только в этом браузере.", status: statuses },
  tg: { name: "Ном", city: "Шаҳр", car: "Мошини ман (тамға, модел, сол)", save: "Захира кардан", saved: "Захира шуд", out: "Баромадан",
    login: "Барои кушодани профил дароед", admin: "Панели админ", orders: "Фармоишҳои ман", none: "Ҳоло фармоиш нест.", cur: "сомонӣ",
    demo: "Реҷаи намоишӣ: маълумот танҳо дар ҳамин браузер мемонад.",
    status: { new: "Нав", confirmed: "Тасдиқ шуд", shipping: "Ба курер супурда шуд", delivered: "Расонида шуд", cancelled: "Бекор шуд" } },
};

export default function Profile() {
  const t = words[useCart().lang];
  const user = useUser();
  const [form, setForm] = useState({ name: "", city: "", car: "" });
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!user) return;
    setForm({ name: user.name, city: user.city, car: localStorage.getItem(`car_${user.phone}`) ?? "" });
    setOrders(readOrders().filter((o) => o.phone === user.phone));
  }, [user]);

  if (!user?.active) {
    return <main className="p-10 text-center"><Link href="/login" className="text-primary">{t.login}</Link></main>;
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    localStorage.setItem(`car_${user.phone}`, form.car);
    const users = readUsers().map((u) => (u.phone === user.phone ? { ...u, name: form.name, city: form.city } : u));
    localStorage.setItem("demo_users", JSON.stringify(users));
    saveUser({ ...user, name: form.name, city: form.city });
    setNote(t.saved);
  }

  return (
    <main className="mx-auto max-w-lg space-y-5 p-4 pb-24">
      <div className="flex items-center gap-4">
        <span className="grid size-16 place-items-center rounded-full bg-primary text-3xl font-black text-primary-foreground">{user.name[0]}</span>
        <div><h1 className="text-2xl font-black">{user.name}</h1><p className="text-muted-foreground">{user.phone}</p></div>
      </div>
      {user.phone === ADMIN_PHONE && <Link href="/manager" className="block rounded-full border border-primary p-3 text-center font-bold text-primary">{t.admin}</Link>}
      <form onSubmit={save} className="space-y-3 rounded-2xl bg-card p-4">
        {(["name", "city", "car"] as const).map((k) => (
          <label key={k} className="block">{t[k]}
            <Input value={form[k]} required={k !== "car"} onChange={(e) => { setForm({ ...form, [k]: e.target.value }); setNote(""); }} />
          </label>
        ))}
        <Button type="submit" className="w-full">{t.save}</Button>
        <p role="status">{note}</p>
      </form>
      <h2 className="text-xl font-bold">{t.orders}</h2>
      {!orders.length && <p className="text-muted-foreground">{t.none}</p>}
      {orders.map((o) => (
        <article key={o.id} className="rounded-xl bg-card p-3">
          <b>№{o.id} · {o.date} · {t.status[o.status]}</b>
          <OrderItems items={o.items} />
          <p className="font-bold text-primary">{o.total} {t.cur}</p>
        </article>
      ))}
      <Button variant="outline" className="w-full" onClick={() => saveUser({ ...user, active: false })}>{t.out}</Button>
      <p className="text-sm text-muted-foreground">{t.demo}</p>
    </main>
  );
}

