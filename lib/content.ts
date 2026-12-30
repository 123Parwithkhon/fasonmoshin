import { mkdir, readFile, writeFile } from "node:fs/promises";
import { categories } from "@/lib/data";
import type { Category } from "@/lib/types";

export type Item = {
  id: number; title: string; title_tg: string; text: string; text_tg: string;
  image: string | null; slug: string; visible: boolean;
};
export type Kind = "slides" | "news" | "reviews";
export type ProductSet = { id: number; title: string; title_tg: string; slugs: string[]; image?: string | null };
export type Settings = Record<"title" | "title_tg" | "delivery" | "delivery_tg" | "phone" | "instagram" | "delivery_image" | "contact_image", string>;
export type Content = Record<Kind, Item[]> & { categories: Category[]; sets: ProductSet[]; settings: Settings };

const review = (id: number, title: string, text: string): Item =>
  ({ id, title, text, title_tg: "", text_tg: "", image: null, slug: "", visible: true });

const defaults: Content = {
  categories, slides: [], news: [],
  reviews: [
    review(1, "Alisher Kuchqorov", "Очки бехтарин будас гап нест"),
    review(2, "Komyor Latifjonovich", "Отличный компактный компрессор. Качает быстро, манометр с подсветкой, удобно проверять давление даже в темноте."),
  ],
  sets: [
    { id: 1, title: "Для зимы", title_tg: "Барои зимистон", slugs: ["seat-heater", "seat-heater-2", "glass-cleaner"] },
    { id: 2, title: "Для таксиста", title_tg: "Барои таксист", slugs: ["holder", "bluetooth", "towels", "vacuum"] },
    { id: 3, title: "В подарок водителю", title_tg: "Тӯҳфа ба ронанда", slugs: ["steering-cover", "cable", "glasses", "vacuum"] },
  ],
  settings: {
    title: "Аксессуары для вашей машины", title_tg: "Лавозимот барои мошини шумо",
    delivery: "Доставка по всей РТ. Сроки, оплата, гарантия и возврат: уточнить.",
    delivery_tg: "Расонидан дар тамоми ҶТ. Мӯҳлат, пардохт, кафолат ва баргардонидан: аниқ карда мешавад.",
    phone: "+992871112323", instagram: "https://www.instagram.com/fasonmoshin_tj", delivery_image: "", contact_image: "",
  },
};

export async function readContent(): Promise<Content> {
  try {
    const saved = JSON.parse(await readFile("data/content.json", "utf8")) as Partial<Content>;
    return { ...structuredClone(defaults), ...saved, settings: { ...defaults.settings, ...saved.settings } };
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    return structuredClone(defaults);
  }
}
export async function writeContent(content: Content) {
  await mkdir("data", { recursive: true });
  await writeFile("data/content.json", JSON.stringify(content, null, 2));
}