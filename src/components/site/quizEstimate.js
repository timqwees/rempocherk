import { QUIZ_STEPS } from "./calcData";

const pick = (id, label) => QUIZ_STEPS.find((step) => step.id === id).options.find((o) => o.label === label);

export function estimate(answers) {
  const home = pick("home", answers.home);
  const level = pick("level", answers.level);
  const baths = pick("baths", answers.baths);
  return (Number(answers.area) || 0) * level.rate * home.factor + baths.extra;
}

export function summary(answers) {
  return QUIZ_STEPS.map((step) =>
    `${step.question} ${step.id === "area" ? `${answers.area} м²` : answers[step.id]}`
  ).join("\n");
}