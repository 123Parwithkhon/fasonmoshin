"use client";
import Link from "next/link";
import { useCart } from "@/components/cart";
import type { ProductSet } from "@/lib/content";
import { useEdits } from "@/lib/edits";
import { dict, nameOf } from "@/lib/i18n";

export function SetsView({ sets }: { sets: ProductSet[] }) {
  const { lang, products } = useCart();
  const edits = useEdits("sets");
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {sets.map((s) => {
        const e = edits[s.id];
        const image = e?.image ?? (s.image ? base + s.image : "");
        return (
          <div key={s.id} className="rounded-lg bg-card p-4">
            {image && <img src={image} alt="" loading="lazy" className="mb-3 h-40 w-full rounded-lg object-cover" />}
            <h3 className="mb-2 border-b-2 border-primary pb-2 font-bold">{e?.title ?? ((lang === "tg" && s.title_tg) || s.title)}</h3>
            {products.filter((p) => s.slugs.includes(p.slug)).map((p) => (
              <Link key={p.id} href={`/product/${p.slug}`} className="flex justify-between gap-3 py-2">
                <span>{nameOf(lang, p)}</span>
                <b className="whitespace-nowrap text-primary">{p.price} {dict[lang].cur}</b>
              </Link>
            ))}
          </div>
        );
      })}
    </div>
  );
}