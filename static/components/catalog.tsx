"use client"; import { MyCar } from "@/components/my-car";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { AddButton, useCart } from "@/components/cart";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { dict, nameOf } from "@/lib/i18n";
import type { Category } from "@/lib/types";

export function Catalog({ categories }: { categories: Category[] }) {
  const { lang, products } = useCart();
  const t = dict[lang];
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(0);
  const list = products.filter(
    (p) => (!cat || p.category_id === cat) && nameOf(lang, p).toLowerCase().includes(q.trim().toLowerCase()),
  );
  const chip = (on: boolean) => `rounded-full border px-4 py-2 ${on ? "bg-primary text-primary-foreground" : ""}`;

  return (
    <section id="catalog" className="scroll-mt-16">
      <MyCar /><Input list="goods" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} aria-label={t.search} />
      <datalist id="goods">{products.map((p) => <option key={p.id} value={nameOf(lang, p)} />)}</datalist><nav className="my-4 flex flex-wrap gap-2">
        <button className={chip(!cat)} onClick={() => setCat(0)}>{t.all}</button>
        {categories.map((c) => (
          <button key={c.id} className={chip(cat === c.id)} onClick={() => setCat(c.id)}>{nameOf(lang, c)}</button>
        ))}
      </nav>
      {!list.length && <p className="py-10 text-muted-foreground">{t.empty}</p>}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => (
          <li key={p.id}>
            <Card className="h-full gap-0 overflow-hidden p-0">
              <div className="relative grid aspect-square place-items-center bg-muted">
                {p.image_url
                  ? <Image src={p.image_url} alt={nameOf(lang, p)} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                  : <ImageIcon aria-hidden className="size-10 text-muted-foreground" />}
              </div>
              <div className="p-3">
                <h2><Link href={`/product/${p.slug}`}>{nameOf(lang, p)}</Link></h2>
                <p className="mt-1 text-xl font-bold text-primary">{p.price} {t.cur}</p>
              </div>
              {p.in_stock && <AddButton id={p.id} />}
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}


