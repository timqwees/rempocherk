import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import FormField from "./FormField";
import ObjectTypePicker from "./ObjectTypePicker";
import { CONTACTS, OBJECT_TYPES } from "./siteData";
import { createLeadToken, submitLeadToPhp } from "@/lib/phpLead";

const EMPTY = { name: "", phone: "", area: "", message: "" };

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Укажите, как к вам обращаться";
  if (form.phone.replace(/\D/g, "").length < 10) errors.phone = "Укажите телефон для связи";
  return errors;
}

export default function LeadForm({
  onSuccess,
  source = "Сайт — заявка на консультацию",
  defaultMessage = "",
  minimal = false,
}) {
  const [form, setForm] = useState({ ...EMPTY, message: defaultMessage });
  const [objectType, setObjectType] = useState(OBJECT_TYPES[0]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const tokenRef = useRef(null);

  const ensureToken = () => {
    if (!tokenRef.current) tokenRef.current = createLeadToken();
    return tokenRef.current;
  };

  const field = (key) => ({
    value: form[key],
    error: errors[key],
    onChange: (event) => {
      ensureToken();
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
    onFocus: () => ensureToken(),
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setStatus("submitting");
    const area = Number(form.area.replace(/[^\d]/g, ""));
    try {
      await submitLeadToPhp({
        name: form.name.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        objectType,
        area: area > 0 ? area : undefined,
        source,
        formId: "lead-form",
        token: ensureToken(),
      });
      onSuccess();
    } catch {
      setStatus("error");
    }
  };

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {!minimal && <ObjectTypePicker value={objectType} onChange={setObjectType} />}

      <div className={minimal ? "space-y-5" : "grid gap-6 sm:grid-cols-2"}>
        {minimal && (
          <FormField
            id="lead-phone"
            label="Телефон"
            type="tel"
            inputMode="tel"
            placeholder="+7 (___) ___-__-__"
            autoComplete="tel"
            required
            {...field("phone")}
          />
        )}
        <FormField id="lead-name" label="Имя" placeholder="Как к вам обращаться" autoComplete="name" required {...field("name")} />
        {!minimal && (
          <FormField
            id="lead-phone"
            label="Телефон"
            type="tel"
            inputMode="tel"
            placeholder="+7 (___) ___-__-__"
            autoComplete="tel"
            required
            {...field("phone")}
          />
        )}
      </div>

      {!minimal && (
        <>
          <FormField id="lead-area" label="Площадь, м²" inputMode="numeric" placeholder="Например, 95" {...field("area")} />
          <FormField id="lead-message" label="О задаче" multiline rows={3} placeholder="Адрес или ЖК, состояние объекта, сроки" {...field("message")} />
        </>
      )}

      <div className="space-y-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-primary px-7 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {submitting ? "Отправляем" : "Отправить заявку"}
        </button>
        {status === "error" && (
          <p role="alert" className="text-xs text-destructive">
            Не удалось отправить заявку. Позвоните нам: {CONTACTS.phone}
          </p>
        )}
        <p className="text-[12px] leading-relaxed text-foreground/50">
          Нажимая кнопку, вы соглашаетесь на обработку персональных данных в соответствии с{" "}
          <Link to="/privacy" className="underline underline-offset-4 hover:text-primary">
            политикой конфиденциальности
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
