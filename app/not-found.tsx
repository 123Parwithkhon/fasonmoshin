import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-10 text-center">
      <h1 className="mb-4 text-3xl font-black">Страница не найдена</h1>
      <Link href="/" className="text-primary">Вернуться в каталог</Link>
    </main>
  );
}