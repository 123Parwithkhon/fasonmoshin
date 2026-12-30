"use client";
import { Button } from "@/components/ui/button";

export default function ErrorPage() {
  return (
    <main className="p-6 text-center">
      <p className="mb-4">Не удалось загрузить каталог. Проверьте интернет.</p>
      <Button onClick={() => window.location.reload()}>Повторить</Button>
    </main>
  );
}