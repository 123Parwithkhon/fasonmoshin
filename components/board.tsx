"use client"; import { OrderItems } from "@/components/order-items";
import { useEffect, useState } from "react";
import { readOrders, readUsers, setStatus, statuses, type DemoOrder, type Status } from "@/lib/demo-orders";

const columns = Object.keys(statuses) as Status[];
const card = "rounded-xl bg-card p-3";

export function Board({ stats }: { stats: boolean }) {
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  useEffect(() => setOrders(readOrders()), []);
  const move = (id: number, status: Status) => { setStatus(id, status); setOrders(readOrders()); };
  const name = (phone: string) => readUsers().find((u) => u.phone === phone)?.name ?? "Гость";

  const today = new Date().toLocaleDateString("ru-RU");
  const month = orders.filter((o) => o.date.slice(3) === today.slice(3));
  const numbers = [
    ["Заказов сегодня", orders.filter((o) => o.date === today).length],
    ["Выручка за месяц, с.", month.filter((o) => o.status === "delivered").reduce((s, o) => s + o.total, 0)],
    ["Ждут обработки", orders.filter((o) => o.status === "new").length],
  ];

  function download() {
    const cell = (v: string | number) => `"${String(v).replace(/^[=+\-@]/, "\t$&").replace(/"/g, '""')}"`;
    const rows = [["Номер", "Дата", "Телефон", "Состав", "Сумма", "Статус"],
      ...orders.map((o) => [o.id, o.date, o.phone, o.items.join(", "), o.total, statuses[o.status]])];
    const url = URL.createObjectURL(new Blob(["\ufeff" + rows.map((r) => r.map(cell).join(";")).join("\r\n")], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: "orders.csv" }).click();
    URL.revokeObjectURL(url);
  }

  if (stats) {
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        {numbers.map(([label, value]) => (
          <div key={label} className={card}><b className="text-3xl text-primary">{value}</b><p className="text-sm">{label}</p></div>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <button onClick={download} className="rounded-md bg-primary px-4 py-2 font-bold text-primary-foreground">Скачать заказы для Excel</button>
      <p className="text-sm text-muted-foreground">Перетащите карточку мышью или выберите статус в списке.</p>
      <div className="flex gap-3 overflow-x-auto pb-3">
        {columns.map((column) => (
          <section key={column} className="w-56 shrink-0 space-y-2 rounded-2xl border p-2" onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { const id = Number(e.dataTransfer.getData("text/plain")); if (id) move(id, column); }}>
            <h3 className="font-bold">{statuses[column]} · {orders.filter((o) => o.status === column).length}</h3>
            {orders.filter((o) => o.status === column).map((o) => (
              <article key={o.id} draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", String(o.id))} className={`${card} cursor-grab space-y-1 text-sm`}>
                <b>№{o.id} · {name(o.phone)}</b>
                <p>{o.phone}</p>
                <OrderItems items={o.items} />
                <p className="font-bold text-primary">{o.total} сомони</p>
                <select aria-label="Статус" value={o.status} onChange={(e) => move(o.id, e.target.value as Status)} className="w-full rounded-md border bg-muted p-1">
                  {columns.map((s) => <option key={s} value={s}>{statuses[s]}</option>)}
                </select>
              </article>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

