"use client";

import { useActionState, useEffect, useRef } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { submitContactMessage } from "@/lib/actions/contact";
import { useI18n } from "@/lib/i18n/provider";
import type { ActionResult } from "@/lib/types";

const initialState: ActionResult = { status: "idle" };

export function ContactForm() {
  const { t } = useI18n();
  const [state, formAction, pending] = useActionState(
    submitContactMessage,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  const errors = state.fieldErrors ?? {};

  return (
    <form
      ref={formRef}
      action={formAction}
      className="card min-w-0 p-5 sm:p-6 md:p-7"
      noValidate
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold tracking-tight">
          {t.contact.formTitle}
        </h3>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          ID / EN
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label">
            {t.contact.name}
            <span className="ml-1 text-accent" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={t.contact.namePlaceholder}
            className="input"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-red-500">
              {errors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="label">
            {t.contact.emailField}
            <span className="ml-1 text-accent" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t.contact.emailPlaceholder}
            className="input"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-red-500">
              {errors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="label">
          {t.contact.message}
          <span className="ml-1 text-accent" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder={t.contact.messagePlaceholder}
          className="input resize-y"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-500">
            {errors.message[0]}
          </p>
        )}
      </div>

      <div className="absolute -left-[9999px] top-auto" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11px] leading-relaxed text-muted">
          {t.contact.formNote}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="btn btn-primary w-full shrink-0 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {pending ? t.contact.sending : t.contact.send}
        </button>
      </div>

      {state.status === "success" && (
        <p
          role="status"
          className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-sm text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t.contact.success}
        </p>
      )}

      {state.status === "error" && (
        <p
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {state.message ?? t.contact.error}
        </p>
      )}
    </form>
  );
}
