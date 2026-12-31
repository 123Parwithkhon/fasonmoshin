"use client";
import Link from "next/link";
import { AddButton, useCart } from "@/components/cart";
import { dict, nameOf } from "@/lib/i18n";
import { text } from "@/lib/text";

export function ProductView({ id, video }: { id: number; video: string | null }) {
  const { lang, products } = useCart();
  const p = products.find((x) => x.id === id);
  if (!p) return null;
  const t = text[lang];
  const tg = lang === "tg";
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const image = p.image_url && (p.image_url.startsWith("data:") ? p.image_url : base + p.image_url);

  return (
    <main className="mx-auto max-w-4xl p-4 pb-24">
      <Link href="/#catalog">{t.back}</Link>
      <div className="mt-4 grid items-start gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl border bg-card">
            {image
              ? <img src={image} alt={nameOf(lang, p)} className="size-full object-cover" />
              : <span className="text-muted-foreground">{t.noPhoto}</span>}
          </div>
          {video && <video src={base + video} controls playsInline preload="metadata" className="w-full rounded-2xl" />}
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-black">{nameOf(lang, p)}</h1>
          <p className="text-4xl font-black text-primary">{p.price} {dict[lang].cur}</p>
          <p className="font-bold">{p.in_stock ? (tg ? "● Дастрас аст" : "● В наличии") : (tg ? "Дастрас нест" : "Нет в наличии")}</p>
          <p>{(tg ? p.description_tg : p.description_ru) ?? t.desc}</p>
          {p.in_stock && <AddButton id={p.id} />}
          <Link href="/cart" className="rounded-full border p-3 text-center">{t.cart}</Link>
        </div>
      </div>
    </main>
  );
}