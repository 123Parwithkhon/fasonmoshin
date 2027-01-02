import { existsSync } from "node:fs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product-view";
import { dict, nameOf } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { getProducts } from "@/lib/store";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return (await getProducts()).find((x) => x.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  if (!p) return {};
  const lang = await getLang();
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const title = `${nameOf(lang, p)}: ${p.price} ${dict[lang].cur} | FasonMoshin`;
  const image = `${site}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p.image_url ?? "/og.png"}`;
  return { title, openGraph: { title, type: "website", images: [image] } };
}

export default async function ProductPage(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  const video = `/videos/${p.slug}.mp4`;
  return <ProductView id={p.id} video={existsSync(`public${video}`) ? video : null} />;
}