import { Sidebar } from "@/components/sidebar";

const groups = [
  { title: "Продажи", items: [{ label: "Заказы", href: "/admin" }] },
  { title: "Каталог", items: [{ label: "Товары", href: "/admin?tab=products" }, { label: "Категории", href: "/admin/categories" }] },
  { title: "Контент", items: [{ label: "Слайды, новости, отзывы", href: "/admin/content" }, { label: "Доставка и контакты", href: "/admin/content" }, { label: "Подборки", href: "/admin/sets" }] },
  { title: "Сайт", items: [{ label: "Открыть сайт", href: "/" }] },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-6xl gap-4 p-4 md:grid-cols-[16rem_1fr]">
      <Sidebar groups={groups} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}