import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="mx-auto grid max-w-6xl grid-cols-2 gap-3 p-4 md:grid-cols-4" aria-busy="true">
      {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="aspect-square" />)}
    </main>
  );
}