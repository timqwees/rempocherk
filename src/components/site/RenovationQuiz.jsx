import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import MaskHeading from "./MaskHeading";
import AreaStepper from "./AreaStepper";
import QuizOptions from "./QuizOptions";
import QuizContact from "./QuizContact";
import QuizResult from "./QuizResult";
import { QUIZ_STEPS, rub } from "./calcData";
import { estimate, summary } from "./quizEstimate";
import { createLeadToken, submitLeadToPhp } from "@/lib/phpLead";

const START = { area: 60 };
const TOTAL = QUIZ_STEPS.length + 1;

export default function RenovationQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(START);
  const [result, setResult] = useState(null);
  const tokenRef = useRef(null);

  const ensureToken = () => {
    if (!tokenRef.current) tokenRef.current = createLeadToken();
    return tokenRef.current;
  };

  const current = QUIZ_STEPS[step];
  const answered = current ? Boolean(answers[current.id]) : true;

  const select = (value) => {
    ensureToken();
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    if (current.options) setStep((s) => s + 1);
  };

  const submit = async ({ name, phone }) => {
    const total = estimate(answers);
    await submitLeadToPhp({
      name,
      phone,
      message: `${summary(answers)}\nПредварительно: от ${rub(total)}`,
      objectType: "Квартира",
      area: Number(answers.area) || undefined,
      source: "Сайт — квиз «Стоимость ремонта под ключ»",
      formId: "quiz-contact",
      token: ensureToken(),
    });
    setResult(total);
  };

  const reset = () => { setStep(0); setAnswers(START); setResult(null); };

  return (
    <section id="remont-calc" className="mx-3 rounded-[32px] bg-card py-20 lg:py-28">
      <div className="mx-auto grid w-full max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
        <div>
          <MaskHeading className="font-display text-[clamp(2.5rem,4.8vw,4.3rem)] leading-[0.95] tracking-[-0.02em]">
            Стоимость ремонта квартиры <em className="italic text-primary">под ключ</em>
          </MaskHeading>
          <p className="mt-5 max-w-[400px] text-[14px] leading-relaxed text-foreground/65">
            Ответьте на {QUIZ_STEPS.length} вопросов — рассчитаем ориентировочную стоимость работ и
            пришлём её на телефон.
          </p>
          {result === null && (
            <div className="mt-10 max-w-[400px]">
              <div className="flex justify-between text-[12px] text-foreground/55">
                <span>Шаг {step + 1} из {TOTAL}</span>
                <span>{Math.round(((step + 1) / TOTAL) * 100)}%</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-foreground/10">
                <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${((step + 1) / TOTAL) * 100}%` }} />
              </div>
            </div>
          )}
        </div>

        <div>
          {result !== null ? (
            <QuizResult total={result} onReset={reset} />
          ) : (
            <>
              <h3 className="mb-6 font-display text-[30px] leading-tight">
                {current ? current.question : "Куда прислать расчёт?"}
              </h3>
              {current?.options && <QuizOptions options={current.options} value={answers[current.id]} onSelect={select} />}
              {current?.id === "area" && (
                <div className="max-w-[360px]">
                  <AreaStepper id="quiz-area" value={answers.area} onChange={(v) => setAnswers((p) => ({ ...p, area: v }))} />
                </div>
              )}
              {!current && <QuizContact onSubmit={submit} />}

              <div className="mt-8 flex items-center justify-between">
                <button type="button" onClick={() => setStep((s) => s - 1)} disabled={step === 0} className="inline-flex items-center gap-2 text-[13px] text-foreground/60 hover:text-foreground disabled:invisible">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Назад
                </button>
                {current && (
                  <button type="button" onClick={() => setStep((s) => s + 1)} disabled={!answered} className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-[13px] font-medium text-background hover:bg-foreground/85 disabled:opacity-40">
                    Далее <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}