"use client";

import { whatsappLinkWith } from "@/content/site";
import { readAttribution } from "@/lib/attribution";
import { pushEvent } from "@/lib/gtm";
import { type Lead, type LeadFields, leadFieldsSchema, segmentOptions } from "@/lib/lead";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { type ReactNode, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";

const formId = "diagnostic-application";
const formVariant = "studio_v1";

const fallbackMessage = (lead: Lead) =>
  `Oi, sou ${lead.name}, da ${lead.clinic} (${lead.location}). Tentei enviar meu briefing no site e não foi. Quero conversar sobre um projeto.`;

export function LeadForm() {
  const router = useRouter();
  const baseId = useId();
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState<Lead | null>(null);
  const submissionId = useRef<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LeadFields>({
    resolver: zodResolver(leadFieldsSchema),
    defaultValues: { name: "", clinic: "", phone: "", location: "", segment: "", website: "" },
    mode: "onTouched",
  });

  const segment = watch("segment");

  const onSubmit = async (data: LeadFields) => {
    setSubmitting(true);
    setFailed(null);
    submissionId.current ??= crypto.randomUUID();
    const lead: Lead = {
      ...data,
      id: submissionId.current,
      source: "site /diagnostico",
      attribution: readAttribution(),
    };
    pushEvent({
      event: "form_submit",
      form_id: formId,
      form_variant: formVariant,
      submission_id: lead.id,
    });

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      pushEvent({
        event: "lead_received",
        form_id: formId,
        form_variant: formVariant,
        submission_id: lead.id,
      });
      router.push("/obrigado");
    } catch {
      setFailed(lead);
      setSubmitting(false);
    }
  };

  const nameId = `${baseId}-name`;
  const companyId = `${baseId}-company`;
  const phoneId = `${baseId}-phone`;
  const goalId = `${baseId}-goal`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field htmlFor={nameId} label="Seu nome" error={errors.name?.message}>
          <input
            id={nameId}
            {...register("name")}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
            className={inputCls}
          />
        </Field>
        <Field htmlFor={companyId} label="Empresa ou negócio" error={errors.clinic?.message}>
          <input
            id={companyId}
            {...register("clinic")}
            autoComplete="organization"
            aria-invalid={Boolean(errors.clinic)}
            aria-describedby={errors.clinic ? `${companyId}-error` : undefined}
            className={inputCls}
          />
        </Field>
        <Field htmlFor={phoneId} label="WhatsApp com DDD" error={errors.phone?.message}>
          <input
            id={phoneId}
            {...register("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(11) 90000-0000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
            className={inputCls}
          />
        </Field>
        <Field
          htmlFor={goalId}
          label="Cidade ou principal objetivo"
          error={errors.location?.message}
        >
          <input
            id={goalId}
            {...register("location")}
            placeholder="Ex.: novo site em SP"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? `${goalId}-error` : undefined}
            className={inputCls}
          />
        </Field>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-foreground-muted">
          O que você quer construir{" "}
          <span className="font-normal text-foreground-subtle">(opcional)</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {segmentOptions.map((option) => {
            const active = segment === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setValue("segment", active ? "" : option)}
                className={cn(
                  "min-h-11 rounded-full border px-4 text-sm transition",
                  active
                    ? "border-copper-light bg-copper/20 text-foreground"
                    : "border-white/[0.12] bg-surface-input text-foreground-muted hover:border-white/[0.24] hover:text-foreground",
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <input
        {...register("website")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />

      {failed ? (
        <div role="alert" className="rounded-[16px] border border-copper-light/40 bg-copper/15 p-4">
          <p className="text-sm font-semibold text-foreground">
            Não conseguimos registrar seu briefing agora.
          </p>
          <p className="mt-1 text-sm text-foreground-muted">
            Mande pelo WhatsApp: a mensagem já vai com os seus dados.
          </p>
          <a
            href={whatsappLinkWith(fallbackMessage(failed))}
            target="_blank"
            rel="noreferrer"
            onClick={() => pushEvent({ event: "whatsapp_click", location: "form-fallback" })}
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-obsidian transition hover:bg-foreground/90"
          >
            <MessageCircle size={16} aria-hidden />
            Enviar pelo WhatsApp
          </a>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 text-[15px] font-semibold text-obsidian transition hover:bg-foreground/90 disabled:opacity-60 sm:w-auto"
      >
        {submitting ? <Loader2 size={18} className="animate-spin" aria-hidden /> : null}
        Enviar e aguardar contato
        {!submitting ? (
          <ArrowRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden
          />
        ) : null}
      </button>
    </form>
  );
}

const inputCls =
  "w-full min-h-12 rounded-[12px] border border-white/[0.12] bg-surface-input px-4 py-3 text-base text-foreground placeholder:text-foreground-subtle transition focus:border-copper-light focus:outline-none";

function Field({
  htmlFor,
  label,
  error,
  children,
}: {
  htmlFor: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="block">
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-foreground-muted">
        {label}
      </label>
      {children}
      {error ? (
        <span
          id={`${htmlFor}-error`}
          className="mt-1.5 block text-xs font-medium text-copper-light"
        >
          {error}
        </span>
      ) : null}
    </div>
  );
}
