export const DESIGN_PACKAGES = [
  {
    id: "plan",
    name: "Планировка",
    rate: 1400,
    weeks: "2–3 нед.",
    what: "Обмеры, варианты планировки, расстановка мебели и сантехники",
  },
  {
    id: "drawings",
    name: "Чертежи для стройки",
    hint: "технический проект",
    rate: 2600,
    weeks: "4–5 нед.",
    what: "Планировка + рабочие чертежи: стены, потолки, свет, розетки, полы, развёртки",
  },
  {
    id: "full",
    name: "Полный проект",
    rate: 5000,
    weeks: "6–8 нед.",
    what: "Визуализации + рабочие чертежи + ведомости отделки, мебели и света",
  },
];

export const QUIZ_STEPS = [
  {
    id: "home",
    question: "Какое у вас жильё?",
    options: [
      { label: "Новостройка без отделки", factor: 1 },
      { label: "Новостройка white box", factor: 0.85 },
      { label: "Вторичное жильё", factor: 1.1 },
    ],
  },
  { id: "area", question: "Какая площадь квартиры?" },
  {
    id: "level",
    question: "Какой ремонт планируете?",
    options: [
      { label: "Косметический", note: "Обновить отделку", rate: 8000 },
      { label: "Капитальный", note: "Электрика, сантехника, стяжка", rate: 13000 },
      { label: "Дизайнерский", note: "Скрытые двери, сложный свет", rate: 18000 },
      { label: "Премиум", note: "Камень, паркет, умный дом", rate: 25000 },
    ],
  },
  {
    id: "baths",
    question: "Сколько санузлов?",
    options: [
      { label: "1", extra: 0 },
      { label: "2", extra: 180000 },
      { label: "3 и больше", extra: 360000 },
    ],
  },
  {
    id: "start",
    question: "Когда хотите начать ремонт?",
    options: [
      { label: "В ближайший месяц" },
      { label: "Через 1–3 месяца" },
      { label: "Через полгода" },
      { label: "Пока присматриваюсь" },
    ],
  },
];

export const rub = (value) =>
  `${(Math.round(value / 1000) * 1000).toLocaleString("ru-RU")} ₽`;