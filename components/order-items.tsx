"use client";
import { useCart } from "@/components/cart";
import { readOrders } from "@/lib/demo-orders";
import { nameOf } from "@/lib/i18n";

export function Thumb({ src }: { src?: string | null }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!src) {
    return (
      <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-muted text-primary">
        <svg viewBox="0 0 32 24" aria-hidden className="w-8"><path d="M2 20l8-13 5 7 5-10 10 16" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </span>
    );
  }
  return <img src={src.startsWith("data:") ? src : base + src} alt="" loading="lazy" className="size-14 shrink-0 rounded-lg object-cover" />;
}

export function OrderItems({ items }: { items: string[] }) {
  const { products } = useCart();
  return (
    <ul className="space-y-2 py-1">
      {items.map((line) => {
        const name = line.split(" × ")[0];
        const p = products.find((x) => x.name_ru === name || nameOf("tg", x) === name);
        return (
          <li key={line} className="flex items-center gap-3">
            {p && <Thumb src={p.image_url} />}
            <span className="min-w-0 break-words">{line}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function OrderById({ id }: { id: number }) {
  return <div className="text-left"><OrderItems items={readOrders().find((o) => o.id === id)?.items ?? []} /></div>;
}