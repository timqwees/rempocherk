// Renovation timeline in abstract units: each stage ends at `end`.
export const STAGES = [
  {
    label: "Черновая коробка",
    short: "Бетон",
    end: 1.5,
    text: "Бетонная коробка после демонтажа: обмеры, новые перегородки и выровненная стяжка по проекту.",
  },
  {
    label: "Инженерные сети",
    short: "Инженерия",
    end: 4,
    text: "Электрика, вентиляция и тёплые полы прокладываются до отделки — каждая трасса по рабочим чертежам.",
  },
  {
    label: "Чистовая отделка",
    short: "Отделка",
    end: 8,
    text: "Паркет ёлочкой, мраморная стена и рейки из ореха ложатся на подготовленную основу.",
  },
  {
    label: "Мебель и комплектация",
    short: "Мебель",
    end: 11,
    text: "Мебель, ткани и предметы из ведомости проекта: закупаем, доставляем и собираем сами.",
  },
  {
    label: "Свет и декор",
    short: "Свет",
    end: 12.5,
    text: "Сценарии света и финальный стайлинг. Квартира готова к заезду.",
  },
];

export const END = 12.5;

const clamp = (v) => Math.min(1, Math.max(0, v));
const span = (e, a, b) => clamp((e - a) / (b - a));

export function progressAt(e) {
  const mep = span(e, 1.5, 4);
  const finish = span(e, 4, 8);
  const furniture = span(e, 8, 11);
  const light = span(e, 11, 12.5);
  return { mep, finish, furniture, light, tools: mep * (1 - clamp(furniture * 3)) };
}

export function stageAt(e) {
  const index = STAGES.findIndex((stage) => e <= stage.end + 0.001);
  return index === -1 ? STAGES.length - 1 : index;
}