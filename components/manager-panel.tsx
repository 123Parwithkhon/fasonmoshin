"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useUser } from "@/components/auth-buttons";
import { useCart } from "@/components/cart";
import { Editor } from "@/components/editor";
import { Sidebar } from "@/components/sidebar";
import type { Item, ProductSet } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ADMIN_PHONE, readOrders, readUsers, resetDemo, setStatus, statuses, type DemoOrder, type DemoUser, type Status } from "@/lib/demo-orders";

export function ManagerPanel({ sets, slides }: { sets: ProductSet[]; slides: Item[] }) {
  const user = useUser();
  const { products } = useCart();
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [users, setUsers] = useState<DemoUser[]>([]);
  const [filter, setFilter] = useState<Status | "">("");
  const [tab, setTab] = useState<"home" | "orders" | "clients" | "slides" | "products" | "sets" | "car">("home");
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const photo = (url?: string | null) => (url ? (url.startsWith("data:") ? url : base + url) : undefined);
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
    <main className="mx-auto grid max-w-6xl gap-4 p-4 pb-24 md:grid-cols-[16rem_1fr]">
      <Sidebar groups={[
        { title: "Продажи", items: [
          { label: "Обзор", on: tab === "home", onClick: () => setTab("home") },
          { label: "Заказы", on: tab === "orders", onClick: () => setTab("orders") },
          { label: "Клиенты", on: tab === "clients", onClick: () => setTab("clients") },
        ] },
        { title: "Контент", items: [
          { label: "Слайдер", on: tab === "slides", onClick: () => setTab("slides") },
          { label: "Каталог", on: tab === "products", onClick: () => setTab("products") },
          { label: "Подборки", on: tab === "sets", onClick: () => setTab("sets") },
          { label: "Моя машина", on: tab === "car", onClick: () => setTab("car") },
        ] },
        { title: "Сайт", items: [{ label: "Открыть сайт", href: "/" }] },
      ]} />
      <div className="min-w-0 space-y-4">
      <h1 className="text-3xl font-black">Админ-панель (демо)</h1>
      {tab === "home" && <div className="grid grid-cols-3 gap-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-card p-3"><b className="text-2xl text-primary">{value}</b><p className="text-sm">{label}</p></div>
        ))}
      </div>}
      {tab === "orders" && <>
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
      </>}
      {tab === "clients" && <>
      <h2 className="text-2xl font-bold">Клиенты</h2>
      {users.filter((u) => u.phone !== ADMIN_PHONE).map((u) => <p key={u.phone} className="rounded-xl bg-card p-3">{u.name} · {u.phone} · {u.city}</p>)}
      </>}
      {tab === "slides" && <Editor section="slides" rows={slides.length
        ? slides.map((s, i) => ({ id: String(i), title: s.title, text: s.text, image: photo(s.image) }))
        : products.slice(0, 4).map((p, i) => ({ id: String(i), title: p.name_ru, text: `${p.price} сомони`, image: photo(p.image_url) }))} />}
      {tab === "products" && <Editor section="products" rows={products.map((p) => (
        { id: String(p.id), title: p.name_ru, price: p.price, image: photo(p.image_url) }))} />}
      {tab === "sets" && <Editor section="sets" rows={sets.map((x) => (
        { id: String(x.id), title: x.title, image: photo(x.image) }))} />}
      {tab === "car" && <Editor section="car" rows={[{ id: "main", title: "Подбор под машину", text: "" }]} />}
      <Button variant="outline" className="w-full" onClick={() => { resetDemo(); window.location.reload(); }}>Сбросить тестовые данные</Button>
      </div>
    </main>
  );
}