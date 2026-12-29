// Отправка заявок в PHP-бэкенд (QweesCore) вместо Base44.
// Фронт-сайт остаётся React; PHP отвечает за письма/CRM и анти-бот.

const ENDPOINT = import.meta.env.VITE_PHP_ENDPOINT || "/send/email";

export function createLeadToken() {
    const ts = Date.now();
    return {
        _ts: String(ts),
        _js_token: String(ts) + String(Math.floor(Math.random() * 900) + 100),
    };
}

function buildLeadBody(payload) {
    const body = new URLSearchParams();
    body.set("имя", String(payload.name ?? "").trim());
    body.set("телефн", String(payload.phone ?? "").trim());
    body.set("сообщение", String(payload.message ?? "").trim());
    body.set("форма", payload.formId || "lead-form");
    body.set("источник_заявки", payload.source || "Сайт — заявка");
    body.set("website", "");

    if (payload.token) {
        body.set("_ts", payload.token._ts);
        body.set("_js_token", payload.token._js_token);
    }

    if (payload.objectType) body.set("object_type", payload.objectType);
    if (payload.area !== undefined && payload.area !== null && payload.area !== "") {
        body.set("area", String(payload.area));
    }

    return body;
}

export async function submitLeadToPhp(payload) {
    const body = buildLeadBody(payload);

    const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
            "Accept": "application/json",
            "X-PHP-AJAX": "1",
        },
        body,
    });

    let data = null;
    try {
        data = await response.json();
    } catch {
        data = null;
    }

    if (!response.ok || !data || data.success !== true) {
        throw new Error(
            (data && data.message) || "Не удалось отправить заявку. Позвоните нам: +7 (495) 473-17-37"
        );
    }

    return data;
}