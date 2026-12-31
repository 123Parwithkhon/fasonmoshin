export const statuses = { new: "Новый", confirmed: "Подтверждён", shipping: "Передан курьеру", delivered: "Доставлен", cancelled: "Отменён" };
export type Status = keyof typeof statuses;
export type DemoUser = { name: string; phone: string; city: string };
export type DemoOrder = { id: number; phone: string; date: string; items: string[]; total: number; status: Status };

export const ADMIN_PHONE = "+992900000000";
export const testUsers: DemoUser[] = [
  { name: "Админ (тест)", phone: ADMIN_PHONE, city: "Душанбе" },
  { name: "Клиент 1 (тест)", phone: "+992900000001", city: "Душанбе" },
  { name: "Клиент 2 (тест)", phone: "+992900000002", city: "Худжанд" },
];
const testOrders: DemoOrder[] = [
  { id: 3, phone: "+992900000002", date: "Тест", items: ["Чехол на руль × 1"], total: 120, status: "new" },
  { id: 2, phone: "+992900000001", date: "Тест", items: ["Беспроводной пылесос × 1"], total: 170, status: "confirmed" },
  { id: 1, phone: "+992900000001", date: "Тест", items: ["Очиститель стёкол × 2"], total: 120, status: "delivered" },
];

function load<T>(key: string, fallback: T): T {
  try { return (JSON.parse(localStorage.getItem(key) ?? "null") as T | null) ?? fallback; } catch { return fallback; }
}
const store = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value));

export const readUsers = () => load("demo_users", testUsers);
export const addUser = (user: DemoUser) => store("demo_users", [...readUsers(), user]);
export const readOrders = () => load("demo_orders", testOrders);
export const setStatus = (id: number, status: Status) =>
  store("demo_orders", readOrders().map((o) => (o.id === id ? { ...o, status } : o)));
export function addOrder(order: Omit<DemoOrder, "id" | "date" | "status">) {
  const list = readOrders();
  const id = Math.max(0, ...list.map((o) => o.id)) + 1;
  store("demo_orders", [{ ...order, id, date: new Date().toLocaleDateString("ru-RU"), status: "new" }, ...list]);
  return id;
}
export const resetDemo = () => ["demo_users", "demo_orders", "user", "cart"].forEach((k) => localStorage.removeItem(k));
