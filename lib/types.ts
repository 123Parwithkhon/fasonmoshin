export type Category = {
  id: number; name_ru: string; name_tg: string | null; slug: string; sort_order: number;
};
export type Product = {
  id: number; category_id: number; name_ru: string; name_tg: string | null; slug: string;
  description_ru: string | null; description_tg: string | null; price: number;
  image_url: string | null; in_stock: boolean; is_active: boolean; created_at: string;
};
type Table<R> = { Row: R; Insert: Partial<R>; Update: Partial<R>; Relationships: [] };
export type Database = {
  public: {
    Tables: { categories: Table<Category>; products: Table<Product> };
    Views: Record<never, never>;
    Functions: Record<never, never>;
  };
};