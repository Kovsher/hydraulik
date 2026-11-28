"use client";

import { useState } from "react";
import { contact, services } from "@/lib/copy";
import { L, type Lang } from "@/lib/i18n";
import { site, whatsappText } from "@/lib/site";
import { Icon } from "./Icons";

const other = L("Inne", "Другое", "Інше", "Other");

/**
 * Name + phone (+ optional topic, urgency, details).
 * The server sends it to the client's Telegram when the bot is configured; otherwise it answers
 * { fallback: "whatsapp" } and the visitor gets WhatsApp opened with the same text ready to send.
 */
export function LeadForm({ lang, topic: initialTopic, source }: { lang: Lang; topic?: string; source: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "wa" | "error">("idle");
  const [error, setError] = useState("");
  const [topic, setTopic] = useState(initialTopic ?? "");
  const [urgent, setUrgent] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  const topics = [...services.map((s) => s.title[lang]), other[lang]];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const digits = (data.phone || "").replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15) {
      setError(contact.errPhone[lang]);
      setState("error");
      return;
    }
    setState("sending");
    const lead = { ...data, topic, urgent, lang, source };
    const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) })
      .then((r) => r.json().catch(() => ({})))
      .catch(() => ({ fallback: "whatsapp" }));
    if (res?.ok) {
      setState("done");
      return;
    }
    if (res?.fallback === "whatsapp") {
      const text = [contact.waGreeting[lang], urgent && `⚠️ ${contact.urgentLabel[lang]}`, topic && `${contact.topicLabel[lang]}: ${topic}`, data.details, `${data.name || ""} ${data.phone}`.trim()]
        .filter(Boolean)
        .join("\n");
      const url = whatsappText(text);
      setWaUrl(url);
      // Popup blockers may refuse this after the await; the button below always works.
      window.open(url, "_blank", "noopener");
      setState("wa");
      return;
    }
    setError(res?.error === "phone" ? contact.errPhone[lang] : `${contact.errSend[lang]} `);
    setState("error");
  }

  if (state === "done" || state === "wa") {
    return (
      <div className="lead-done" role="status">
        <span className="lead-done-icon">
          <Icon name="check" size={30} />
        </span>
        <h3>{contact.doneTitle[lang]}</h3>
        <p>{state === "wa" ? contact.waDone[lang] : contact.doneBody[lang]}</p>
        {state === "wa" && (
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <Icon name="whatsapp" size={18} /> WhatsApp
          </a>
        )}
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={submit} noValidate>
      <div className="lead-row">
        <label className="field">
          <input name="name" autoComplete="name" placeholder=" " maxLength={80} />
          <span>{contact.nameLabel[lang]}</span>
        </label>
        <label className="field">
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder=" " required maxLength={24} />
          <span>{contact.phoneLabel[lang]} *</span>
        </label>
      </div>
      <fieldset className="lead-topics">
        <legend className="mono">{contact.topicLabel[lang]}</legend>
        <div className="chip-row">
          {topics.map((t) => (
            <button type="button" key={t} className={`chip chip-sm${topic === t ? " is-on" : ""}`} aria-pressed={topic === t} onClick={() => setTopic(topic === t ? "" : t)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="field field-area">
        <textarea name="details" rows={2} placeholder=" " maxLength={1500} />
        <span>{contact.detailsLabel[lang]}</span>
      </label>
      <label className="toggle">
        <input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />
        <i aria-hidden="true" />
        <Icon name="bolt" size={16} /> {contact.urgentLabel[lang]}
      </label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state === "error" && (
        <p className="form-error" role="alert">
          {error}
          {error !== contact.errPhone[lang] && <a href={site.phoneHref}>{site.phone}</a>}
        </p>
      )}
      <button type="submit" className="btn btn-primary btn-lg btn-wide" disabled={state === "sending"}>
        {state === "sending" ? contact.sending[lang] : contact.send[lang]} <Icon name="arrow" size={18} />
      </button>
      <div className="lead-alt">
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
          <Icon name="whatsapp" size={17} /> WhatsApp
        </a>
        <a href={site.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
          <Icon name="telegram" size={17} /> Telegram
        </a>
      </div>
      <p className="form-note">{contact.note[lang]}</p>
    </form>
  );
}
