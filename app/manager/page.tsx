"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useUser } from "@/components/auth-buttons";
import { Button } from "@/components/ui/button";
import { ADMIN_PHONE, readOrders, readUsers, resetDemo, setStatus, statuses, type DemoOrder, type DemoUser, type Status } from "@/lib/demo-orders";

export default function Manager() {
  const user = useUser();
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [users, setUsers] = useState<DemoUser[]>([]);
  const [filter, setFilter] = useState<Status | "">("");
  useEffect(() => { setOrders(readOrders()); setUsers(readUsers()); }, []);

  if (user?.phone !== ADMIN_PHONE || !user.active) {
    return (
      <main className="p-10 text-center">
        <p className="mb-4">Раздел только для тестового администратора.</p>
        <Link href="/login" className="text-primary">Войти</Link>
      </main>
    );
  }

  const stats = [
    ["Новых", orders.filter((o) => o.status === "new").length],
    ["Клиентов", users.filter((u) => u.phone !== ADMIN_PHONE).length],
    ["Доставлено, с.", orders.filter((o) => o.status === "delivered").reduce((s, o) => s + o.total, 0)],
  ];
  const change = (id: number, status: Status) => { setStatus(id, status); setOrders(readOrders()); };

  return (
    <main className="mx-auto max-w-3xl space-y-4 p-4 pb-24">
      <h1 className="text-3xl font-black">Админ-панель (демо)</h1>
      <div className="grid grid-cols-3 gap-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-card p-3"><b className="text-2xl text-primary">{value}</b><p className="text-sm">{label}</p></div>
        ))}
      </div>
      <h2 className="text-2xl font-bold">Заказы</h2>
      <select aria-label="Фильтр" className="w-full rounded-md border bg-card p-2" value={filter} onChange={(e) => setFilter(e.target.value as Status | "")}>
        <option value="">Все статусы</option>
        {Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
      {orders.filter((o) => !filter || o.status === filter).map((o) => {
        const client = users.find((u) => u.phone === o.phone);
        return (
          <article key={o.id} className="space-y-2 rounded-xl bg-card p-4">
            <b>№{o.id} · {client?.name} · {o.phone}</b>
            <p className="text-muted-foreground">{client?.city} · {o.date}</p>
            <p>{o.items.join(", ")}</p>
            <p className="text-xl font-bold text-primary">{o.total} сомони</p>
            <select aria-label="Статус" className="w-full rounded-md border bg-muted p-2" value={o.status} onChange={(e) => change(o.id, e.target.value as Status)}>
              {Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </article>
        );
      })}
      <h2 className="text-2xl font-bold">Клиенты</h2>
      {users.filter((u) => u.phone !== ADMIN_PHONE).map((u) => <p key={u.phone} className="rounded-xl bg-card p-3">{u.name} · {u.phone} · {u.city}</p>)}
      <Button variant="outline" className="w-full" onClick={() => { resetDemo(); window.location.reload(); }}>Сбросить тестовые данные</Button>
    </main>
  );
}