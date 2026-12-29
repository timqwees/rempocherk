const POINTS = [
  { title: "Разбор ваших пожеланий", text: "Обсудим, каким вы видите будущий интерьер, что для вас важно и каким бюджетом располагаете." },
  { title: "Анализ планировки", text: "Изучим особенности вашей квартиры и предложим, как эффективнее использовать пространство." },
  { title: "Подбор дизайнера", text: "Подберём специалиста, который работает в близком вам стиле и имеет опыт реализации похожих проектов." },
  { title: "Предварительный расчёт стоимости", text: "Сориентируем по стоимости дизайн-проекта и ремонта." },
  { title: "Индивидуальный план действий", text: "Расскажем, с чего начать, в какой последовательности проводить работы и сколько времени займёт каждый этап." },
];

export default function ConsultationPoints() {
  return (
    <div className="rounded-[28px] bg-background p-6 text-foreground sm:p-10">
      <h3 className="font-display text-[clamp(1.9rem,3vw,2.5rem)] leading-tight">
        Что вы получите на первой консультации?
      </h3>
      <ol className="mt-8 divide-y divide-foreground/10">
        {POINTS.map((point, index) => (
          <li key={point.title} className="grid grid-cols-[48px_1fr] gap-4 py-5 first:pt-0 last:pb-0">
            <span className="font-display text-[22px] tabular-nums text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="text-[16px] font-medium">{point.title}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-foreground/60">{point.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}