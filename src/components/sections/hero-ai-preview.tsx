"use client";

import { hero } from "@/content/hero";
import { cn } from "@/lib/utils";
import { CheckCircle2, Layers, Sparkles, Workflow } from "lucide-react";
import { type KeyboardEvent, useState } from "react";

const capabilityIcon = {
  sites: Sparkles,
  sistemas: Layers,
  automacoes: Workflow,
} as const;

export function HeroAiPreview() {
  const [activeId, setActiveId] = useState(hero.capabilities[0].id);
  const activeIndex = hero.capabilities.findIndex((c) => c.id === activeId);
  const current = hero.capabilities[activeIndex] ?? hero.capabilities[0];
  const Icon = capabilityIcon[current.id];

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % hero.capabilities.length;
    if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + hero.capabilities.length) % hero.capabilities.length;
    if (nextIndex >= 0) {
      event.preventDefault();
      const target = hero.capabilities[nextIndex];
      setActiveId(target.id);
      document.getElementById(`hero-tab-${target.id}`)?.focus();
    }
  };

  return (
    <figure className="mx-auto mt-9 w-full max-w-[920px] sm:mt-11">
      <div className="rounded-[28px] border border-white/[0.1] bg-surface/95 p-2.5 shadow-[var(--shadow-window)] sm:p-3.5">
        <div className="flex flex-col gap-3 px-2 pt-1.5 pb-3 sm:flex-row sm:items-center sm:justify-between sm:px-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" aria-hidden />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" aria-hidden />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" aria-hidden />
            <span className="ml-2 truncate text-xs font-medium text-foreground-subtle">
              {current.windowLabel}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Frentes da Kora"
            className="inline-flex w-full justify-between rounded-full border border-white/[0.08] bg-obsidian/70 p-1 sm:w-auto sm:justify-start"
          >
            {hero.capabilities.map((item, idx) => {
              const selected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  id={`hero-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`hero-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(e) => onTabKeyDown(e, idx)}
                  className={cn(
                    "min-h-9 flex-1 whitespace-nowrap rounded-full px-2.5 text-xs font-medium transition-all duration-200 sm:flex-none sm:px-3.5 sm:text-[13px]",
                    selected
                      ? "bg-foreground text-obsidian shadow-sm"
                      : "text-foreground-muted hover:text-foreground",
                  )}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ceramic proof window */}
        <div
          id={`hero-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`hero-tab-${current.id}`}
          key={current.id}
          className="hero-fade-in rounded-[20px] bg-ceramic p-5 text-left text-ceramic-ink sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-warning-light">
              <Icon size={14} aria-hidden />
              {current.tabLabel}
            </p>
            <span className="rounded-full bg-ceramic-soft px-2.5 py-1 text-xs font-medium text-ceramic-muted">
              {current.badge}
            </span>
          </div>

          <p className="display-balanced mt-3 max-w-[36ch] text-[length:var(--fs-h3)] text-ceramic-ink">
            {current.title}
          </p>
          <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-ceramic-muted sm:text-[15px]">
            {current.subtitle}
          </p>

          <ol className="mt-5 grid gap-2.5 sm:grid-cols-3">
            {current.items.map((item, idx) => (
              <li
                key={item.id}
                className="flex flex-col justify-between rounded-[14px] border border-ceramic-border bg-ceramic-soft/85 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-ceramic-subtle tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-ceramic-muted">{item.meta}</span>
                  </div>
                  <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-ceramic-ink">
                    {item.label}
                  </p>
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-positive-light">
                  <CheckCircle2 size={13} aria-hidden />
                  {item.status}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-4 flex flex-col gap-1.5 rounded-[14px] border border-ceramic-border bg-ceramic-soft px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-ceramic-ink">{current.footerLabel}</p>
            <p className="text-xs font-medium text-ceramic-subtle sm:text-right">
              {current.footerHint}
            </p>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-[13px] text-foreground-subtle">
        {hero.caption}
      </figcaption>
    </figure>
  );
}
