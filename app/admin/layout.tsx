import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav className="mx-auto flex max-w-3xl flex-wrap gap-4 p-4 font-bold text-primary">
        <Link href="/admin">Товары и заказы</Link>
        <Link href="/admin/categories">Категории</Link>
        <Link href="/admin/content">Сайт</Link>
        <Link href="/admin/sets">Подборки</Link>
      </nav>
      {children}
    </>
  );
}