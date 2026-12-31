"use client";
import { useCart } from "@/components/cart";
import { saveEdit } from "@/lib/edits";

export function Stock() {
  const { products } = useCart();
  return (
    <div className="space-y-1 rounded-xl bg-card p-3">
      <h2 className="font-bold">Наличие</h2>
      {products.map((p) => (
        <label key={p.id} className="flex cursor-pointer items-center justify-between gap-3 py-1">
          <span>{p.name_ru}</span>
          <input type="checkbox" role="switch" className="size-6 accent-primary" checked={p.in_stock}
            onChange={(e) => saveEdit("products", String(p.id), { in_stock: e.target.checked })} />
        </label>
      ))}
    </div>
  );
}