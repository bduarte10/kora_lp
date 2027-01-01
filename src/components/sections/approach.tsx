"use client";

import { Reveal } from "@/components/motion/reveal";
import { type ApproachStep, approach } from "@/content/approach";
import { cn } from "@/lib/utils";
import { type KeyboardEvent, useState } from "react";

function ApproachVisual({ step }: { step: ApproachStep }) {
  return (
    <div
      key={step.id}
      role="tabpanel"
      id={`approach-panel-${step.id}`}
      aria-labelledby={`approach-tab-${step.id}`}
      className="hero-fade-in w-full max-w-[400px] rounded-[20px] bg-ceramic p-5 text-ceramic-ink shadow-[var(--shadow-lg)] sm:p-6"
    >
      <div className="flex items-center justify-between gap-2 border-b border-ceramic-border pb-3">
        <span className="text-xs font-semibold text-ceramic-ink">
          {step.number} · {step.visualTitle}
        </span>
        <span className="rounded-full bg-ceramic-soft px-2.5 py-0.5 text-[11px] font-medium text-ceramic-subtle">
          {step.visualBadge}
        </span>
      </div>

      {/* Stage-specific minimal architectural diagram */}
      {step.id === "diagnostico" ? (
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-[12px] border border-dashed border-ceramic-border bg-ceramic-soft p-3 text-center">
            <span className="block text-[11px] font-semibold text-ceramic-subtle">Hoje</span>
            <span className="mt-1 block text-xs font-medium text-ceramic-ink">Planilhas</span>
          </div>
          <div className="rounded-[12px] border border-warning-light/30 bg-warning-bg-light p-3 text-center">
            <span className="block text-[11px] font-semibold text-warning-light">Gargalo</span>
            <span className="mt-1 block text-xs font-medium text-ceramic-ink">Retrabalho</span>
          </div>
          <div className="rounded-[12px] border border-positive-light/25 bg-positive-bg-light p-3 text-center">
            <span className="block text-[11px] font-semibold text-positive-light">Alvo</span>
            <span className="mt-1 block text-xs font-medium text-ceramic-ink">Fluxo único</span>
          </div>
        </div>
      ) : null}

      {step.id === "design" ? (
        <div className="mt-4 space-y-2 rounded-[14px] border border-ceramic-border bg-ceramic-soft p-3.5">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-20 rounded-full bg-ceramic-ink" aria-hidden />
            <span className="h-5 w-14 rounded-full bg-copper" aria-hidden />
          </div>
          <div className="h-3 w-3/4 rounded-full bg-ceramic-ink/20" aria-hidden />
          <div className="h-2.5 w-1/2 rounded-full bg-ceramic-ink/12" aria-hidden />
          <div className="grid grid-cols-2 gap-2 pt-2">
            <div className="h-14 rounded-[10px] border border-ceramic-border bg-ceramic" />
            <div className="h-14 rounded-[10px] border border-ceramic-border bg-ceramic" />
          </div>
        </div>
      ) : null}

      {step.id === "engenharia" ? (
        <div className="mt-4 rounded-[14px] bg-surface p-4 text-foreground">
          <div className="flex items-center justify-between text-[11px] text-foreground-subtle">
            <span className="font-mono">kora/app</span>
            <span className="font-medium text-positive">Build OK</span>
          </div>
          <div className="mt-3 space-y-1.5 font-mono text-[11px] text-foreground-muted">
            <p>
              <span className="text-copper-light">→</span> UI responsiva mobile/desktop
            </p>
            <p>
              <span className="text-copper-light">→</span> APIs, CRM e WhatsApp conectados
            </p>
            <p>
              <span className="text-copper-light">→</span> SEO técnico e Core Web Vitals
            </p>
          </div>
        </div>
      ) : null}

      {step.id === "autonomia" ? (
        <div className="mt-4 flex items-center justify-between rounded-[14px] border border-positive-light/25 bg-positive-bg-light px-4 py-3">
          <div>
            <p className="text-xs font-semibold text-positive-light">Em produção</p>
            <p className="text-sm font-semibold text-ceramic-ink">Chave entregue ao cliente</p>
          </div>
          <span className="rounded-full bg-ceramic px-2.5 py-1 text-[11px] font-semibold text-ceramic-ink">
            100% seu
          </span>
        </div>
      ) : null}

      <dl className="mt-4 divide-y divide-ceramic-border border-t border-ceramic-border">
        {step.highlights.map((item) => (
          <div key={item.key} className="flex items-center justify-between gap-4 py-2.5 text-xs">
            <dt className="text-ceramic-subtle">{item.key}</dt>
            <dd className="text-right font-semibold text-ceramic-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Approach() {
  const [activeId, setActiveId] = useState<ApproachStep["id"]>(approach.steps[0].id);
  const activeIndex = approach.steps.findIndex((s) => s.id === activeId);
  const current = approach.steps[activeIndex] ?? approach.steps[0];
  const progressPercent = ((activeIndex + 1) / approach.steps.length) * 100;

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % approach.steps.length;
    if (event.key === "ArrowLeft")
      next = (index - 1 + approach.steps.length) % approach.steps.length;
    if (next >= 0) {
      event.preventDefault();
      const target = approach.steps[next];
      setActiveId(target.id);
      document.getElementById(`approach-tab-${target.id}`)?.focus();
    }
  };

  return (
    <section id="abordagem" className="section bg-canvas">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">{approach.eyebrow}</p>
          <h2 className="display mt-4 max-w-[20ch] text-[length:var(--fs-h1)] text-foreground">
            {approach.title} <span className="text-foreground-subtle">{approach.titleMuted}</span>
          </h2>
          <div className="kora-beam mt-8" aria-hidden />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 grid overflow-hidden rounded-[24px] border border-white/[0.08] bg-surface lg:grid-cols-12">
            {/* Left copy & step controls */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <div
                  role="tablist"
                  aria-label="Etapas da abordagem Kora"
                  className="flex flex-wrap gap-2"
                >
                  {approach.steps.map((step, idx) => {
                    const selected = step.id === current.id;
                    return (
                      <button
                        key={step.id}
                        id={`approach-tab-${step.id}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls={`approach-panel-${step.id}`}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActiveId(step.id)}
                        onKeyDown={(e) => onKeyDown(e, idx)}
                        className={cn(
                          "min-h-9 rounded-full px-3.5 text-xs font-medium transition",
                          selected
                            ? "bg-foreground text-obsidian"
                            : "border border-white/[0.1] bg-obsidian/50 text-foreground-muted hover:text-foreground",
                        )}
                      >
                        {step.number} · {step.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-10 lg:mt-14">
                  <h3 className="display-balanced text-[length:var(--fs-h2)] text-foreground">
                    {current.statement}
                  </h3>
                  <p className="mt-4 max-w-[50ch] text-[15px] leading-relaxed text-foreground-muted sm:text-base">
                    {current.description}
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-4">
                <div className="flex items-center justify-between text-xs text-foreground-subtle">
                  <span className="font-mono uppercase tracking-[0.06em]">{current.label}</span>
                  <span className="tabular-nums">
                    {current.number} / 0{approach.steps.length}
                  </span>
                </div>
                <div
                  aria-hidden
                  className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]"
                >
                  <div
                    className="h-full rounded-full bg-copper-light transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right copper-lit ceramic proof stage */}
            <div className="kora-stage-glow flex min-h-[340px] items-center justify-center border-t border-white/[0.06] p-6 sm:p-10 lg:col-span-6 lg:border-t-0 lg:border-l">
              <ApproachVisual step={current} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
