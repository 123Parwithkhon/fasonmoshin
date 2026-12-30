"use server";
import { getLang } from "@/lib/lang";
import { readStore, writeStore } from "@/lib/store";

export type CarState = { message: string; values: Record<string, string> };

export async function sendCar(_: CarState, form: FormData): Promise<CarState> {
  const tg = (await getLang()) === "tg";
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const values = { brand: get("brand"), model: get("model"), year: get("year"), name: get("name"), phone: get("phone") };
  const year = Number(values.year);

  const bad =
    get("website") !== "" ||
    Object.values(values).some((v) => !v || v.length > 60) ||
    !Number.isInteger(year) || year < 1950 || year > 2027 ||
    !/^\+?[\d\s()-]{9,20}$/.test(values.phone);
  if (bad) return { values, message: tg ? "Майдонҳоро санҷед." : "Проверьте поля: год и телефон." };

  if (process.env.NODE_ENV === "production") {
    return { values, message: tg ? "Дархост фиристода нашуд. Занг занед." : "Заявка не отправлена. Позвоните нам." };
  }
  const store = await readStore();
  store.orders.push({
    id: store.orders.length + 1, name: values.name, phone: values.phone, city: "Подбор под машину",
    comment: "", items: [`${values.brand} ${values.model}, ${values.year}`], total: 0, status: "new",
  });
  await writeStore(store);
  return { values: {}, message: tg ? "Дархост сабт шуд." : "Заявка сохранена." };
}