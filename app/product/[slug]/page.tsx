import { existsSync } from "node:fs";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product-view";
import { getProducts } from "@/lib/store";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = (await getProducts()).find((x) => x.slug === slug);
  if (!p) notFound();
  const video = `/videos/${p.slug}.mp4`;
  return <ProductView id={p.id} video={existsSync(`public${video}`) ? video : null} />;
}