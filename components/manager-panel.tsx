"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useUser } from "@/components/auth-buttons";
import { Board } from "@/components/board";
import { useCart } from "@/components/cart";
import { Editor } from "@/components/editor";
import { Sidebar } from "@/components/sidebar";
import { Stock } from "@/components/stock";
import type { Item, ProductSet } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ADMIN_PHONE, readUsers, resetDemo, type DemoUser } from "@/lib/demo-orders";

export function ManagerPanel({ sets, slides }: { sets: ProductSet[]; slides: Item[] }) {
  const user = useUser();
  const { products } = useCart();
  const [users, setUsers] = useState<DemoUser[]>([]);
  const [tab, setTab] = useState<"home" | "orders" | "clients" | "slides" | "products" | "sets" | "car">("home");
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const photo = (url?: string | null) => (url ? (url.startsWith("data:") ? url : base + url) : undefined);
  useEffect(() => { setUsers(readUsers()); }, []);

  if (user?.phone !== ADMIN_PHONE || !user.active) {
    return (
      <main className="p-10 text-center">
        <p className="mb-4">Раздел только для тестового администратора.</p>
        <Link href="/login" className="text-primary">Войти</Link>
      </main>
    );
  }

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
      {(tab === "home" || tab === "orders") && <Board key={tab} stats={tab === "home"} />}
      {tab === "clients" && <>
      <h2 className="text-2xl font-bold">Клиенты</h2>
      {users.filter((u) => u.phone !== ADMIN_PHONE).map((u) => <p key={u.phone} className="rounded-xl bg-card p-3">{u.name} · {u.phone} · {u.city}</p>)}
      </>}
      {tab === "slides" && <Editor section="slides" rows={slides.length
        ? slides.map((s, i) => ({ id: String(i), title: s.title, text: s.text, image: photo(s.image) }))
        : products.slice(0, 4).map((p, i) => ({ id: String(i), title: p.name_ru, text: `${p.price} сомони`, image: photo(p.image_url) }))} />}
      {tab === "products" && <Stock />}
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