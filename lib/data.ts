import type { Category, Product } from "@/lib/types";

export const categories: Category[] = [
  { id: 1, name_ru: "Уход", name_tg: null, slug: "care", sort_order: 1 },
  { id: 2, name_ru: "Электроника", name_tg: null, slug: "electronics", sort_order: 2 },
  { id: 3, name_ru: "Комфорт", name_tg: null, slug: "comfort", sort_order: 3 },
  { id: 4, name_ru: "Зима", name_tg: null, slug: "winter", sort_order: 4 },
];

// Добавили фото в public\images\<slug>.webp? Впишите slug сюда.
const photos: string[] = ["steering-cover", "vacuum", "foam-3l", "seat-heater"];

const product = (id: number, category_id: number, name_ru: string, slug: string, price: number): Product => ({
  id, category_id, name_ru, slug, price,
  name_tg: null, description_ru: null, description_tg: null,
  image_url: photos.includes(slug) ? `/images/${slug}.webp` : null,
  in_stock: true, is_active: true, created_at: "2026-12-26",
});

export const products: Product[] = [
  product(1, 3, "Чехол на руль", "steering-cover", 120),
  product(2, 1, "Беспроводной пылесос", "vacuum", 170),
  product(3, 1, "Пенообразователь 3 л", "foam-3l", 140),
  product(4, 4, "Подогрев сиденья, 1 шт.", "seat-heater", 200),
  product(5, 4, "Подогрев сиденья, 2 шт.", "seat-heater-2", 350),
  product(6, 1, "Очиститель стёкол", "glass-cleaner", 60),
  product(7, 3, "Магнитный держатель", "holder", 60),
  product(8, 1, "Микрофибровые полотенца (пара)", "towels", 70),
  product(9, 2, "Bluetooth-адаптер", "bluetooth", 80),
  product(10, 2, "Светящийся кабель", "cable", 120),
  product(11, 3, "Очки «день/ночь»", "glasses", 150),
];