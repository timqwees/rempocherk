import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import FormField from "./FormField";
import { CONTACTS } from "./siteData";

export default function QuizContact({ onSubmit }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const next = {};
    if (name.trim().length < 2) next.name = "Укажите, как к вам обращаться";
    if (phone.replace(/\D/g, "").length < 10) next.phone = "Укажите телефон для расчёта";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("submitting");
    try {
      await onSubmit({ name: name.trim(), phone: phone.trim() });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="quiz-name" label="Имя" autoComplete="name" placeholder="Как к вам обращаться" value={name} error={errors.name} onChange={(e) => setName(e.target.value)} />
        <FormField id="quiz-phone" label="Телефон" type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" value={phone} error={errors.phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-primary px-7 text-[14px] font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        Получить расчёт
      </button>
      {status === "error" && (
        <p role="alert" className="text-xs text-destructive">Не удалось отправить. Позвоните нам: {CONTACTS.phone}</p>
      )}
      <p className="text-[12px] leading-relaxed text-foreground/50">
        Нажимая кнопку, вы соглашаетесь с{" "}
        <Link to="/privacy" className="underline underline-offset-4 hover:text-primary">политикой конфиденциальности</Link>.
      </p>
    </form>
  );
}