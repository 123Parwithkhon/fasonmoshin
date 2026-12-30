export type DemoOrder = { id: number; phone: string; date: string; items: string[]; total: number };

export function readOrders(): DemoOrder[] {
  try { return JSON.parse(localStorage.getItem("orders") ?? "[]") as DemoOrder[]; } catch { return []; }
}
export function addOrder(order: Omit<DemoOrder, "id" | "date">) {
  const list = readOrders();
  const id = list.length + 1;
  localStorage.setItem("orders", JSON.stringify([{ ...order, id, date: new Date().toLocaleDateString("ru-RU") }, ...list]));
  return id;
}