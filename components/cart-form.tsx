"use client";
import Link from "next/link";
import { useActionState } from "react";
import { checkOrder, type OrderState } from "@/app/actions";
import { useCart } from "@/components/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { dict, nameOf } from "@/lib/i18n";
import { text } from "@/lib/text";

const start: OrderState = { message: "", values: { name: "", phone: "", city: "", comment: "" } };

export function CartForm({ phone }: { phone: string }) {
  const { lang, items, change, products } = useCart();
  const t = text[lang];
  const cur = dict[lang].cur;
  const [state, action, pending] = useActionState(checkOrder, start);
  const lines = products.filter((p) => p.in_stock && items[p.id]);
  const total = lines.reduce((sum, p) => sum + p.price * items[p.id], 0);
  const order = Object.fromEntries(lines.map((p) => [p.id, items[p.id]]));

  return (
    <main className="mx-auto max-w-lg space-y-4 p-4 pb-24">
      <Link href="/">{t.back}</Link>
      <h1 className="text-3xl font-black">{t.cart}</h1>
      {!lines.length && <p>{t.emptyCart}</p>}
      {lines.map((p) => (
        <div key={p.id} className="flex items-center justify-between gap-3">
          <span>{nameOf(lang, p)}<br /><b className="text-primary">{p.price * items[p.id]} {cur}</b></span>
          <span className="flex items-center gap-3">
            <Button variant="outline" aria-label={t.less} onClick={() => change(p.id, -1)}>−</Button>
            {items[p.id]}
            <Button variant="outline" aria-label={t.more} onClick={() => change(p.id, 1)}>+</Button>
          </span>
        </div>
      ))}
      {lines.length > 0 && (
        <form action={action} className="space-y-3">
          <p className="text-2xl font-black">{t.total}: {total} {cur}</p>
          <input type="hidden" name="cart" value={JSON.stringify(order)} />
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
          {(["name", "phone", "city", "comment"] as const).map((k) => (
            <Input key={k} name={k} type={k === "phone" ? "tel" : "text"} placeholder={t[k]} aria-label={t[k]}
              defaultValue={state.values[k]} required={k !== "comment"} />
          ))}
          <Button type="submit" disabled={pending} className="w-full">{t.check}</Button>
          <p role="status">{state.message}</p>
          <a href={`tel:${phone}`} className="block text-center font-bold text-primary">{t.call}: {phone}</a>
        </form>
      )}
    </main>
  );
}