export type Group = { title: string; items: { label: string; href?: string; onClick?: () => void; on?: boolean }[] };

export function Sidebar({ groups }: { groups: Group[] }) {
  const item = "block w-full rounded-lg px-3 py-2 text-left hover:bg-muted";
  return (
    <aside className="h-fit space-y-2 rounded-2xl bg-card p-3 md:sticky md:top-24">
      {groups.map((g) => (
        <details key={g.title} open>
          <summary className="cursor-pointer px-3 py-2 text-sm font-bold uppercase text-muted-foreground">{g.title}</summary>
          {g.items.map((i) => i.href
            ? <a key={i.label} href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${i.href}`} className={item}>{i.label}</a>
            : <button key={i.label} onClick={i.onClick} className={`${item} ${i.on ? "bg-primary font-bold text-primary-foreground hover:bg-primary" : ""}`}>{i.label}</button>)}
        </details>
      ))}
    </aside>
  );
}