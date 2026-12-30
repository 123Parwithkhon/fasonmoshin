import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddButton } from "@/components/cart";
import { dict, nameOf } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { getProducts } from "@/lib/store";
import { text } from "@/lib/text";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const products = await getProducts();
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const lang = await getLang();
  const t = text[lang];

  return (
    <main className="mx-auto flex max-w-lg flex-col gap-4 p-4 pb-24">
      <Link href="/">{t.back}</Link>
      <div className="relative grid aspect-square place-items-center rounded-lg bg-muted">
        {p.image_url
          ? <Image src={p.image_url} alt={nameOf(lang, p)} fill sizes="(max-width: 512px) 100vw, 512px" className="rounded-lg object-cover" />
          : <span className="text-muted-foreground">{t.noPhoto}</span>}
      </div>
      <h1 className="text-3xl font-black">{nameOf(lang, p)}</h1>
      <p className="text-2xl font-bold text-primary">{p.price} {dict[lang].cur}</p>
      <p>{(lang === "tg" ? p.description_tg : p.description_ru) ?? t.desc}</p>
      {p.in_stock && <AddButton id={p.id} />}
    </main>
  );
}