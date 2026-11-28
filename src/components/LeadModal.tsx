"use client";

import { useEffect, useRef, useState } from "react";
import { contact, ui } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { Icon } from "./Icons";
import { LeadForm } from "./LeadForm";

const EVENT = "lead:open";

/** Opens the request dialog from anywhere, optionally with a topic (e.g. a service name). */
export function LeadButton({ topic, className = "btn btn-primary", children }: { lang?: Lang; topic?: string; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: topic }))}>
      {children}
    </button>
  );
}

export function LeadModal({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [topic, setTopic] = useState<string | undefined>();
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    const open = (e: Event) => {
      setTopic((e as CustomEvent<string | undefined>).detail);
      setFormKey((k) => k + 1);
      ref.current?.showModal();
    };
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  return (
    <dialog
      ref={ref}
      className="lead-modal"
      aria-labelledby="leadTitle"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="lead-modal-box">
        <button type="button" className="lead-modal-close" aria-label={ui.close[lang]} onClick={() => ref.current?.close()}>
          <Icon name="close" size={22} />
        </button>
        <p className="eyebrow">
          <i className="pulse" aria-hidden="true" /> {ui.urgent[lang]}
        </p>
        <h2 id="leadTitle">{contact.formTitle[lang]}</h2>
        <p className="muted">{contact.modalSub[lang]}</p>
        <LeadForm key={formKey} lang={lang} topic={topic} source="modal" />
      </div>
    </dialog>
  );
}
