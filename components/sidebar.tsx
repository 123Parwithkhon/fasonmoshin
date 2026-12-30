export type Group = { title: string; items: { label: string; href?: string; onClick?: () => void; on?: boolean }[] };

export function Sidebar({ groups }: { groups: Group[] }) {
  const item = "block shrink-0 whitespace-nowrap rounded-lg px-3 py-2 text-left hover:bg-muted md:w-full";
  return (
    <aside className="flex h-fit min-w-0 gap-1 overflow-x-auto rounded-2xl bg-card p-2 md:sticky md:top-24 md:block md:space-y-2 md:p-3">
      {groups.map((g) => (
        <div key={g.title} className="contents md:block">
          <p className="hidden px-3 py-2 text-sm font-bold uppercase text-muted-foreground md:block">{g.title}</p>
          {g.items.map((i) => i.href
            ? <a key={i.label} href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${i.href}`} className={item}>{i.label}</a>
            : <button key={i.label} onClick={i.onClick} className={`${item} ${i.on ? "bg-primary font-bold text-primary-foreground hover:bg-primary" : ""}`}>{i.label}</button>)}
        </div>
      ))}
    </aside>
  );
}