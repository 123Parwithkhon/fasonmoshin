export type Lang = "ru" | "tg";

export const dict = {
  ru: {
    catalog: "Каталог", sets: "Подборки", call: "Позвонить", choose: "Выбрать товар",
    search: "Поиск товара", find: "Найти", all: "Все", cur: "сомони",
    empty: "Товары не найдены. Измените поиск или категорию.",
  },
  tg: {
    catalog: "Феҳрист", sets: "Маҷмӯаҳо", call: "Занг задан", choose: "Интихоби мол",
    search: "Ҷустуҷӯи мол", find: "Ёфтан", all: "Ҳама", cur: "сомонӣ",
    empty: "Мол ёфт нашуд. Ҷустуҷӯ ё категорияро иваз кунед.",
  },
};

const tgNames: Record<string, string> = {
  care: "Нигоҳубин", electronics: "Электроника", comfort: "Роҳат", winter: "Зимистон",
  "steering-cover": "Ғилофи чанбараки рул", vacuum: "Чангкашаки бесим",
  "foam-3l": "Моеи кафккунанда 3 л", "seat-heater": "Гармкунаки курсӣ, 1 дона",
  "seat-heater-2": "Гармкунаки курсӣ, 2 дона", "glass-cleaner": "Тозакунандаи шиша",
  holder: "Нигоҳдорандаи магнитӣ", towels: "Сачоқҳои микрофибрӣ (ҷуфт)",
  bluetooth: "Адаптери Bluetooth", cable: "Кабели дурахшон", glasses: "Айнаки «рӯз/шаб»",
};

export const nameOf = (lang: Lang, item: { slug: string; name_ru: string; name_tg?: string | null }) =>
  lang === "tg" ? item.name_tg || tgNames[item.slug] || item.name_ru : item.name_ru;