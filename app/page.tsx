import Image from "next/image";
import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { AddButton } from "@/components/cart";
import { Collections } from "@/components/collections";
import { Info } from "@/components/info";
import { Slider } from "@/components/slider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { readContent } from "@/lib/content";
import { dict, nameOf } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { getProducts } from "@/lib/store";

type Props = { searchParams: Promise<{ q?: string; category?: string }> };

export default async function Home({ searchParams }: Props) {
  const products = await getProducts();
  const { categories, slides, settings } = await readContent();
  const { q = "", category = "" } = await searchParams;
  const lang = await getLang();
  const t = dict[lang];
  const tg = lang === "tg";
  const active = categories.find((c) => c.slug === category);
  const search = q.trim().toLowerCase();
  const list = products.filter(
    (p) => (!active || p.category_id === active.id) && nameOf(lang, p).toLowerCase().includes(search),
  );
  const own = slides.filter((s) => s.visible).map((s) => ({
    href: s.slug ? `/product/${s.slug}?s=${s.id}` : `/?s=${s.id}#catalog`,
    title: (tg && s.title_tg) || s.title, price: (tg && s.text_tg) || s.text, image: s.image,
  }));
  const banner = own.length ? own : products.slice(0, 4).map((p) => ({
    href: `/product/${p.slug}`, title: nameOf(lang, p), price: `${p.price} ${t.cur}`, image: p.image_url,
  }));
  const chip = (on: boolean) => `rounded-md border px-4 py-2 ${on ? "bg-primary text-primary-foreground" : ""}`;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24">
      <section className="py-14">
        <h1 className="max-w-3xl text-4xl font-black md:text-6xl">{(tg && settings.title_tg) || settings.title}</h1>
        <a href="#catalog" className="mt-6 inline-block rounded-md bg-primary px-5 py-3 font-bold text-primary-foreground">{t.choose}</a>
        {banner.length > 0 && <Slider slides={banner} />}
      </section>

      <section id="catalog" className="scroll-mt-16">
        <form action="/" className="flex gap-2">
          {active && <input type="hidden" name="category" value={active.slug} />}
          <Input name="q" type="search" defaultValue={q} placeholder={t.search} aria-label={t.search} />
          <Button type="submit">{t.find}</Button>
        </form>
        <nav className="my-4 flex flex-wrap gap-2">
          <Link href="/" scroll={false} className={chip(!active)}>{t.all}</Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/?category=${c.slug}`} scroll={false} className={chip(active?.id === c.id)}>{nameOf(lang, c)}</Link>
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

      <Collections />
      <Info />
    </main>
  );
}